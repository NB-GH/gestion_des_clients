import { useState, useRef } from 'react'
import { useNavigate } from 'react-router'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid' 
import listPlugin from '@fullcalendar/list' 
import interactionPlugin from '@fullcalendar/interaction'
import { Navigate } from 'react-router'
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
const [evenements, setEvenements] = useState({
    id:"", 
    rdv_dh_deb:"", 
    rdv_dh_fin:"", 
    conseiller_id:"", 
    client_id:""
  }); 

export default function Calendar() {

    // const [errorMessage, setErrorMessage] = useState("");
    // const [successMessage, setSuccessMessage] = useState("");
    //
  //   try{
  //       const apiPath = import.meta.env.VITE_API_ROOT;
  //       console.log(apiPath);
  //       console.log(import.meta.env)
  //       const response = await fetch(
  //           `${apiPath}/calendar_action.php`,{
  //               method: 'GET',
  //               headers: {'Content-Type': 'application/json'},
  //               body: JSON.stringify({email, pwd})
  //           });
  //       const text = await response.text();
  //       console.log("Réponse brute login:", text);
        const evenements = JSON.parse(response);
        //on instancie le calendrier
  //       try {
  //       const data = JSON.parse(text);

  //       if(!data.status ==="success"){
  //           setErrorMessage(data.message || "Connecting to RDV failed !");
  //           setSuccessMessage("");
  //       }
  //       }catch(parseError){
  //           console.error("error parsing.json", parseError)
  //       }
  //       } catch (err) {
  //           setErrorMessage("Server error :"+ err.message);
  //           setSuccessMessage("");
  //       }
  //   };      

  const calendarRef = useRef(null)
  // let isSelected = false;
  return (
    <>
      <Logout />
      <div id="buttons">
        <button id='btn-ajout' disabled>Ajouter l'évenement</button>
        <button id='btn-modif' disabled>Modifier l'évenement</button>
        <button id='btn-suppr' disabled={!isSelected} onClick={() => select.event.remove()}>Supprimer l'évenement</button>
      </div>
      <FullCalendar
        defaultTimedEventDuration={'00:30'}
        //type de plugins
        plugins={[ dayGridPlugin,listPlugin,timeGridPlugin,interactionPlugin ]}
        initialView="timeGridWeek"
        weekends={true}
        locale="fr"
        //duration={00:30}
        //evenements enregistrés
        events={events}
        select={()=> (isSelected=true)}
        //reference a une Api
        ref={calendarRef}
        //elements presents sur la bar de navigation
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'listWeek,dayGridMonth,timeGridWeek,timeGridDay',
        }}
        buttonText={{
          today: 'Aujourd\'hui',
          month: 'Mois',
          week: 'Semaine',
          list: 'Liste',
          aday: 'Journée pleine'
        }}
        //modifier l'evenement
        editable={true}
        //selectionne un créneau
        selectable={true}
        // reserve 
        //forceEventDuration={true}
        //selectMirror={true}
        //nombre maximal d'events par jour 
        dayMaxEvents={true}
        // localise dans le cosmetique
        //interdit la reservation allday
        allDaySlot={false}
        //heure disponibles aux RDVs
        slotMinTime={heureDeb}
        slotMaxTime={heureFin}
        //1event par 1
        eventMaxStack={1}
        //Maintenant
        nowIndicator={true}
        eventDrop={(infos)=>{
          console.log(infos);
        }}
      />
    </>
  )
}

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





