import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid' 
import listPlugin from '@fullcalendar/list' 
import interactionPlugin from '@fullcalendar/interaction'
//import { sliceEvents } from '@fullcalendar/core'

//Ces infos seront complétés par une API depuis dashboard du conseiller
let heureDeb = '09:00:00';
let heureFin = '18:00:00';
let events = [
  {id:0, title:'maria', date:'2025-12-25T12:05:00', editable: false},
  {id:1, title:'marcella', date: '2025-12-26T12:00:00', editable:true},
  {id:2, title: 'angella', date: '2025-12-24T15:00:00'},
  {id:3, title: 'perilla', date: '2025-12-29T11:30:00'}
  // {url:'./events.php'}
];

export default function CalendarClient({user, setUser}) {
  const [rdvs, setRdvs] = useState([]);
  const [others, setOthers] = useState([]);
  const [rdvData, setRdvData] = useState({
    id:"",
    start:"",
    end:"",
    conseiller_id:"",
    client_id:""
  });
  const [evenements, setEvenements] = useState({
    id:"", 
    rdv_dh_deb:"", 
    rdv_dh_fin:"", 
    conseiller_id:"", 
    client_id:""
  }); 
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadRdv () {
    try{
      const apiPath = import.meta.env.VITE_API_ROOT;
      const response = await fetch(
        `${apiPath}/load_rdv_action.php`,{
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
      const text = await response.text();
      console.log("Réponse brute login:", text);
      try{
      const data = JSON.parse(text);
      console.log(data);
      if(data.status ==="success"){
        setSuccessMessage(data.message);
        setErrorMessage("");
        const formattedRdvs = (data.rdvs||[]).map((rdv)=>({id: rdv.id, title: `RDV ${rdv.id}`, start: rdv.start, end: rdv.end, editable: true, startEditable: true, durationEditable: false}));
        setRdvs(formattedRdvs);
        const formattedOthers = (data.others||[]).map((other)=>({start: other.start, end: other.end, display:'background', backgroundColor:'red', editable: false, durationEditable: false, startEditable: false}));
        setOthers(formattedOthers);
      } else {
        setErrorMessage(data.message || "Loading to RDV failed !");
        setSuccessMessage("");
      }
      }catch(parseError){
        console.error("error parsing.json", parseError)
      }
    } catch (err) {
      setErrorMessage("Server error :"+ err.message);
      setSuccessMessage("");
    };
  };

  useEffect(() => {
    if(token){
      loadRdv();
    }else{
      navigate("/login");
    }}, [navigate]);

  function formatDateTimeFR(date) {
    return new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short"
    }).format(date);
  };
  function formatTimeFR(date) {
    return new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  };

  async function handleDateClick (info) {
    const start = new Date(info.date);
    const end = new Date(info.date);
    end.setMinutes(end.getMinutes() + 30);
    for (let i=0; i<others.length; i++){
      const otherStartTime = new Date(others[i].start).getTime();
      if (start.getTime() === otherStartTime) {
        return;
      }
    }
    const confirmCreate = window.confirm(`Rendez-vous le ${formatDateTimeFR(start)} et jusqu'à ${formatTimeFR(end)}\n\n Êtes vous sûr de vouloir réserver ce rendez-vous ?\n (cette action est irréversible)`);
    if (confirmCreate) {
      createRdv(start, end, user.conseiller_firstname, user.conseiller_name);
    }else{
      return;
    };
  };

  async function handleEventClick (info) {
    const event = info.event;
    for (let i=0; i<others.length; i++){
      const otherStartTime = new Date(others[i].start).getTime();
      if (event.start.getTime() === otherStartTime) {
        return;
      }
    }
    const confirmDelete = window.confirm(`Rendez-vous le ${formatDateTimeFR(event.start)} et jusqu'à ${formatTimeFR(event.end)}\n\n Êtes vous sûr de vouloir supprimer ce rendez-vous ?\n (cette action est irréversible)`);
    if (confirmDelete) {
      deleteRdv(event.id);
    }else{
      return;
    };
  };

  async function handleEventDrop (info) {
    const newEvent = info.event;
    const oldEvent = info.oldEvent;
    const confirmUpdate = window.confirm(`Rendez-vous le ${formatDateTimeFR(oldEvent.start)} et jusqu'à ${formatTimeFR(oldEvent.end)}\n\n Êtes vous sûr de vouloir décaler ce rendez-vous au ${formatDateTimeFR(newEvent.start)} et jusqu'à ${formatTimeFR(newEvent.end)} ?\n (cette action est irréversible)`);
    if (confirmUpdate) {
      updateRdv(oldEvent.id, newEvent.start, newEvent.end);
    }else{
      info.revert();
    };
  };

  async function createRdv (start, end) {
    try{
      const apiPath = import.meta.env.VITE_API_ROOT;
      const response = await fetch(
        `${apiPath}/create_rdv_action.php`,{
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({start, end})
        });
      const text = await response.text();
      console.log("Réponse brute login:", text);
      try{
      const data = JSON.parse(text);
      if(data.status ==="success"){
        setSuccessMessage(data.message);
        setErrorMessage("");
        loadRdv();
      }else{
        setErrorMessage(data.message || "Creating the RDV failed !");
        setSuccessMessage("");
      };
      }catch(parseError){
        console.error("error parsing.json", parseError)
      }
    } catch (err) {
      setErrorMessage("Server error :"+ err.message);
      setSuccessMessage("");
    };
  };

  async function deleteRdv (id) {
    try {
      const apiPath = import.meta.env.VITE_API_ROOT;
      const response = await fetch(
        `${apiPath}/delete_rdv_action.php`,{
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({id})
        });
      const text = await response.text();
      console.log("Réponse brute login:", text);
      try{
      const data = JSON.parse(text);
      if(data.status ==="success"){
        setSuccessMessage(data.message);
        setErrorMessage("");
        loadRdv();
      }else{
        setErrorMessage(data.message || "Deleting the RDV failed !");
        setSuccessMessage("");
      }
      }catch(parseError){
        console.error("error parsing.json", parseError)
      }
    } catch (err) {
      setErrorMessage("Server error :"+ err.message);
      setSuccessMessage("");
    };
  };

  async function updateRdv (id, start, end) {
    try{
      const apiPath = import.meta.env.VITE_API_ROOT;
      const response = await fetch(
        `${apiPath}/update_rdv_action.php`,{
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({id, start, end})
        });
      const text = await response.text();
      console.log("Réponse brute login:", text);
      try{
      const data = JSON.parse(text);
      if(data.status ==="success"){
        setSuccessMessage(data.message);
        setErrorMessage("");
        loadRdv();
      }else{
        setErrorMessage(data.message || "Updating the RDV failed !");
        setSuccessMessage("");
      }
      }catch(parseError){
        console.error("error parsing.json", parseError)
      }
    } catch (err) {
      setErrorMessage("Server error :"+ err.message);
      setSuccessMessage("");
    };
  };
  // let isSelected = false;
  return (
    <>
      <FullCalendar
        defaultTimedEventDuration={'00:30'}
        //type de plugins
        plugins={[ dayGridPlugin,listPlugin,timeGridPlugin,interactionPlugin ]}
        initialView="timeGridWeek"
        weekends={true}
        //duration={00:30}
        //evenements enregistrés
        events={[...rdvs, ...others]}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        eventDrop={handleEventDrop}
        //elements presents sur la bar de navigation
        headerToolbar={{
          left: 'prev,today,next',
          center: 'title',
          right: 'listYear,dayGridMonth,timeGridWeek,timeGridDay',
        }}
        //traduction en français
        locale="fr"
        buttonText={{
          today: 'Aujourd\'hui',
          month: 'Mois',
          week: 'Semaine',
          list: 'Liste',
          day: 'Jour',
        }}
        allDayText='Journée pleine'
        noEventsContent="Aucun événement à afficher"
        //modifier l'evenement
        editable={true}
        eventStartEditable={true}
        eventDurationEditable={false}
        selectable={true}
        eventOverlap={false}
        selectOverlap={false}
        // reserve 
        //forceEventDuration={true}
        selectMirror={false}
        //nombre maximal d'events par jour 
        dayMaxEvents={true}
        //interdit la reservation allday
        allDaySlot={false}
        //heure disponibles aux RDVs
        slotMinTime={heureDeb}
        slotMaxTime={heureFin}
        slotDuration="00:30:00"
        snapDuration="00:30:00"
        //1event par 1
        eventMaxStack={1}
        //Maintenant
        nowIndicator={true}
      />
    </>
  )
}



// Alors, je dois recuperer le token du connecté pour savoir quels rdv renvoyer
// Puis je dois ajouter dans Calendar.jsx encore une fonction pour ouvrir une modal
// à la sélection sur un horaire pour réserver ce créneau avec deamnde de confirmation
// et au click sur un evenement pour le supprimer avec confirmation
// et au drop pour modifier l'evenement avec confiramtion aussi

// Ensuite, il va falloir implémenter un envoi de mail aux 2 parties pour chacune de ces actions







//Samuel jeudi 1 janv
//const events = evenements.map(rdv => ({ id: rdv.id, title: rdv.title || rdv.client_nom, start: `${rdv.date}T${rdv.hour}`, end: rdv.date_fin ? `${rdv.date_fin}T${rdv.heure_fin}` : undefined, backgroundColor: getEventColor(rdv.statut), borderColor: getEventColor(rdv.statut), textColor: '#ffffff', extendedProps: { clientNom: rdv.client_nom, clientEmail: rdv.client_email, clientTel: rdv.client_tel, duree: rdv.duree, notes: rdv.notes, statut: rdv.statut } }));
//const handleEventClick = (info) => { if (onEventClick) { onEventClick({ event: info.event, jsEvent: info.jsEvent, view: info.view }); } };
// function Calendrier({
//  evenements,
// onDateClick,
// onEventClick,
// onEventDrop,
// onEventResize
// }) {
// const calendarRef = useRef(null);


// export default function Calendar () {
//   const calendarRef = useRef(null)

//   function goNext() {
//     const calendarApi = calendarRef.current.getApi()
//     calendarApi.next()
//   }

//   return (
//     <>
//       <button onClick={goNext}>Go Next !</button>
//       <FullCalendar ref={calendarRef} plugins={[dayGridPlugin]}/>
//     </>
//   )
// }

// const events = [
//   {title: 'Meeting', start: new Date()}
// ]

// export default function DemoApp() {
//   return (
//     <div>
//       <h1>DemoApp</h1>
//       <FullCalendar
//         plugins={[ dayGridPlugin ]}
//         initialView="dayGridMonth"
//         weekends={false}
//         events={events}
//         eventContent={renderEventContent}
//       />
//     </div>
//   )
// }

// function renderEventContent(){
//   return (
//     <>
//       <b>{eventInfo.timeText}</b>
//       <i>{eventInfo.event.title}</i>
//     </>
//   )
// }

// 
//function renderEventContent(eventInfo) {
//   return(
//     <>
//       <b>{eventInfo.timeText}</b>
//       <i>{eventInfo.event.title}</i>
//     </>
//   )
// }


// function CustomView(props) {
//   let segs = sliceEvents(props, true)
//   return (
//     <div>
//       <div classNameName='view-title'>
//         {props.dateProfile.currentRange.start.toUTCString()}
//       </div>
//       <div classNameName='view-events'>
//         {segs.length} evenements
//       </div>
//     </div>
//   );
// }



// const CustomViewPlugin = createPlugin({
//   views: {
//     custom: CustomView
//   }
// })





