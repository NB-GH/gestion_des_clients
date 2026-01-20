import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid' 
import listPlugin from '@fullcalendar/list' 
import interactionPlugin from '@fullcalendar/interaction'

export default function CalendarConseiller() {
  const [rdvs, setRdvs] = useState([]);
  const heureDeb = '09:00:00';
  const heureFin = '17:00:00';
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // fonction qui gère la requête API vers load_all_rdv_action.php
  // pour charger tous les rdv du conseiller connecté 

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
      const data = await response.json();
      if(data.status ==="success"){
        setSuccessMessage(data.message || "Loading to all RDV succeed !");
        setErrorMessage("");
        const formattedRdvs = (data.allRdvs||[]).map((rdv)=>({id: rdv.id, title: `${rdv.client_firstname} ${rdv.client_name}`, start: rdv.start, end: rdv.end, extendedProps: {client_firstname: rdv.client_firstname, client_name: rdv.client_name}}));
        setRdvs(formattedRdvs);
      } else {
        setErrorMessage(data.message || "Loading to all RDV failed !");
        setSuccessMessage("");
      }
    } catch (err) {
      console.error("Error :", err)
      setErrorMessage("Server connection error");
      setSuccessMessage("");
    };
  };      

  useEffect(() => {
    if(token){
      loadAllRdv();
    }else{
      navigate("/login");
    }}, [navigate]);
  
  //fonctions qui formatent les dates et heures  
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

  //fonction qui gère le click sur un rdv et ouvre 
  // une alerte avec les infos du rdv
  async function handleEventClick (info) {
    const event = info.event;
    alert(`Rendez-vous le ${formatDateTimeFR(event.start)} et jusqu'à ${formatTimeFR(event.end)} avec le client : ${event.extendedProps.client_firstname} ${event.extendedProps.client_name}`);
  };

  return (
    <>
      <FullCalendar
        //type de plugins
        plugins={[ dayGridPlugin,listPlugin,timeGridPlugin,interactionPlugin ]}
        initialView="timeGridWeek"
        weekends={true}
        aspectRatio={1.6}
        selectMirror={false}
        eventMaxStack={1}
        //Maintenant
        nowIndicator={true}
        // affichage et fonction sur les rdv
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
        //interdiction d'interaction sur le calendrier
        editable={false}
        eventStartEditable={false}
        eventDurationEditable={false}
        selectable={false}
        eventOverlap={false}
        selectOverlap={false}
        //interdit la reservation allday
        allDaySlot={false}
        //horaires et créneaux disponibles aux RDVs
        slotMinTime={heureDeb}
        slotMaxTime={heureFin}
        slotDuration="00:30:00"
        snapDuration="00:30:00"
      />
    </>
  );
};
