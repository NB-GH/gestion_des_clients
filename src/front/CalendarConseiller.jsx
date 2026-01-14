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

export default function CalendarConseiller({user, setUser}) {
  const [rdvs, setRdvs] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadAllRdv () {
    try{
      const apiPath = import.meta.env.VITE_API_ROOT;
      const response = await fetch(
        `${apiPath}/load_all_rdv_action.php`,{
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
      const text = await response.text();
      console.log("Réponse brute login:", text);
      try {
      const data = JSON.parse(text);
      console.log(data);
      if(data.status ==="success"){
        setSuccessMessage(data.message);
        setErrorMessage("");
        const formattedRdvs = (data.allRdvs||[]).map((rdv)=>({id: rdv.id, title: `${rdv.client_firstname} ${rdv.client_name}`, start: rdv.start, end: rdv.end, extendedProps: {client_firstname: rdv.client_firstname, client_name: rdv.client_name}}));
        setRdvs(formattedRdvs);
      } else {
        setErrorMessage(data.message || "Loading to all RDV failed !");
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
      loadAllRdv();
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


  async function handleEventClick (info) {
    const event = info.event;
    alert(`Rendez-vous le ${formatDateTimeFR(event.start)} et jusqu'à ${formatTimeFR(event.end)} avec le client : ${event.extendedProps.client_firstname} ${event.extendedProps.client_name}`);
  };

  return (
    <>
      <FullCalendar
        height={1500}
        defaultTimedEventDuration={'00:30'}
        //type de plugins
        plugins={[ dayGridPlugin,listPlugin,timeGridPlugin,interactionPlugin ]}
        initialView="timeGridWeek"
        weekends={true}
        //duration={00:30}
        //evenements enregistrés
        events={[...rdvs]}
        eventClick={handleEventClick}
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
        editable={false}
        eventStartEditable={false}
        eventDurationEditable={false}
        selectable={false}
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



