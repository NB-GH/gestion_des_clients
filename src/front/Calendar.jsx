import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid'
import listPlugin from '@fullcalendar/list'
import interactionPlugin from '@fullcalendar/interaction'
import { Navigate } from 'react-router'
import Logout from './Logout'
import ConfirmModal from './ConfirmModal'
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

export default function Calendar({user, setUser}) {
const [rdvs, setRdvs] = useState({})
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
  const token = localStorage.getItem("token");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalAction, setModalAction] = useState(null);
  const [pendingEventId, setPendingEventId] = useState(null);

  useEffect(() => {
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
          if(data.status === "success"){
            setSuccessMessage(data.message);
            setErrorMessage("");
            setRdvs(data.rdvs);
          } else {
            setErrorMessage(data.message || "Loading to RDV failed !");
            setSuccessMessage("");
          }
        }catch(parseError){
          console.error("error parsing.json", parseError);
          setErrorMessage("Erreur de lecture de la réponse serveur");
          setSuccessMessage("");
        }
      } catch (err) {
        setErrorMessage("Server error :"+ err.message);
        setSuccessMessage("");
      };
      return (rdvs);
    };
    loadRdv();
  }, [token]);

  function formatDateFR(date) {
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

  async function handleDateClick (info) {
    // Bloquer la prise de RDV depuis la vue mois (dayGridMonth)
    if (info.view.type === 'dayGridMonth') {
      alert('La prise de rendez-vous n\'est pas disponible dans la vue mois.\nVeuillez utiliser la vue semaine ou jour pour réserver un créneau.');
      return;
    }
    
    const start = new Date(info.date);
    const end = new Date(info.date);
    end.setMinutes(end.getMinutes() + 30);
    //const event = info.date;
    const confirmReserve = window.confirm(`Rendez-vous le ${formatDateFR(start)} et jusqu'à ${formatDateFR(end)}\n\n Êtes vous sûr de vouloir réserver ce rendez-vous ?\n (cette action est irréversible)`);
    if (confirmReserve) {
      createRdv(start, end);
    };
  };

  function handleEventClick(info) {
    const event = info.event;
    setModalMessage(
      `Rendez-vous le ${formatDateFR(event.start)} et jusqu'à ${formatDateFR(event.end)}\n\nÊtes vous sûr de vouloir supprimer ce rendez-vous ?\n(cette action est irréversible)`
    );
    setPendingEventId(event.id);
    setModalAction('delete');
    setModalOpen(true);
  }

  function handleModalConfirm() {
    if (modalAction === 'delete' && pendingEventId) {
      deleteRdv(pendingEventId);
    }
    setModalOpen(false);
    setPendingEventId(null);
    setModalAction(null);
  }

  function handleModalCancel() {
    setModalOpen(false);
    setPendingEventId(null);
    setModalAction(null);
  }

  async function handleEventDrop (info) {
    const newEvent = info.event;
    const oldEvent = info.oldEvent;
    const confirmUpdate = window.confirm(`Rendez-vous le ${formatDateFR(oldEvent.start)} et jusqu'à ${formatDateFR(oldEvent.end)}\n\n Êtes vous sûr de vouloir décaler ce rendez-vous au ${formatDateFR(newEvent.start)} et jusqu'à ${formatDateFR(newEvent.end)} ?\n (cette action est irréversible)`);
    if (confirmUpdate) {
      updateRdv(oldEvent.id, newEvent.start, newEvent.end);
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
      console.log("Réponse brute createRdv:", text);
      try{
        const data = JSON.parse(text);
        setEvenements(data);
        console.log(evenements);
        if(data.status === "success"){
          setSuccessMessage(data.message || "RDV créé avec succès !");
          setErrorMessage("");
          window.location.reload();
        } else {
          setErrorMessage(data.message || "Creating the RDV failed !");
          setSuccessMessage("");
        }
      }catch(parseError){
        console.error("error parsing.json", parseError);
        setErrorMessage("Erreur de lecture de la réponse serveur");
        setSuccessMessage("");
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
      console.log("Réponse brute deleteRdv:", text);
      try{
        const data = JSON.parse(text);
        setEvenements(data);
        console.log(evenements);
        if(data.status === "success"){
          setSuccessMessage(data.message || "RDV supprimé avec succès !");
          setErrorMessage("");
          window.location.reload();
        } else {
          setErrorMessage(data.message || "Deleting the RDV failed !");
          setSuccessMessage("");
        }
      }catch(parseError){
        console.error("error parsing.json", parseError);
        setErrorMessage("Erreur de lecture de la réponse serveur");
        setSuccessMessage("");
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
      console.log("Réponse brute updateRdv:", text);
      try{
        const data = JSON.parse(text);
        setEvenements(data);
        console.log(evenements);
        if(data.status === "success"){
          setSuccessMessage(data.message || "RDV mis à jour avec succès !");
          setErrorMessage("");
          window.location.reload();
        } else {
          setErrorMessage(data.message || "Updating the RDV failed !");
          setSuccessMessage("");
        }
      }catch(parseError){
        console.error("error parsing.json", parseError);
        setErrorMessage("Erreur de lecture de la réponse serveur");
        setSuccessMessage("");
      }
    } catch (err) {
      setErrorMessage("Server error :"+ err.message);
      setSuccessMessage("");
    };
  };





  // let isSelected = false;
  return (
    <>
      <ConfirmModal
        isOpen={modalOpen}
        message={modalMessage}
        onConfirm={handleModalConfirm}
        onCancel={handleModalCancel}
      />
      <FullCalendar
        defaultTimedEventDuration={'00:30'}
        //type de plugins
        plugins={[ dayGridPlugin,listPlugin,timeGridPlugin,interactionPlugin ]}
        initialView="timeGridWeek"
        weekends={true}
        //duration={00:30}
        //evenements enregistrés
        events={rdvs}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        eventDrop={handleEventDrop}
        //elements presents sur la bar de navigation
        headerToolbar={{
          left: 'prev,today,next',
          center: 'title',
          right: 'listMonth,dayGridMonth,timeGridWeek,timeGridDay',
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
        //selectionne un créneau
        selectable={true}
        // reserve 
        //forceEventDuration={true}
        //selectMirror={true}
        //nombre maximal d'events par jour 
        dayMaxEvents={true}
        //interdit la reservation allday
        allDaySlot={false}
        //heure disponibles aux RDVs
        slotMinTime={heureDeb}
        slotMaxTime={heureFin}
        slotDuration={'00:30:00'}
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





