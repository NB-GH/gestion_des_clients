import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid' 
import listPlugin from '@fullcalendar/list' 
import interactionPlugin from '@fullcalendar/interaction'

export default function CalendarClient() {
  const [rdvs, setRdvs] = useState([]);
  const [others, setOthers] = useState([]);
  const heureDeb = '09:00:00';
  const heureFin = '17:00:00';
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // fonction qui gère la requête API vers load_rdv_action.php
  // pour charger tous les rdv du client connecté 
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
      const data = await response.json();
      if(data.status ==="success"){
        setSuccessMessage(data.message|| "Loading to RDV succeed !");
        setErrorMessage("");
        const formattedRdvs = (data.rdvs||[]).map((rdv)=>({id: rdv.id, title: 'Rendez-vous', start: rdv.start, end: rdv.end, editable: true, startEditable: true, durationEditable: false}));
        setRdvs(formattedRdvs);
        const formattedOthers = (data.others||[]).map((other)=>({start: other.start, end: other.end, display:'background', backgroundColor:'red', editable: false, durationEditable: false, startEditable: false}));
        setOthers(formattedOthers);
      } else {
        setErrorMessage(data.message || "Loading to RDV failed !");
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
      loadRdv();
    }else{
      navigate("/login");
    }}, [navigate]);
  // fonctions qui formatent les dates et heures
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

  // fonction qui gère le click sur une date et ouvre 
  // une alerte de création de rdv 
  async function handleDateClick (info) {
    const maintenant = new Date().getTime();
    const deuxJours = (maintenant + 172800000);
    const start = new Date(info.date);
    const end = new Date(info.date);
    end.setMinutes(end.getMinutes() + 30);
    for (let i=0; i<others.length; i++){
      const otherStartTime = new Date(others[i].start).getTime();
      if (start.getTime() === otherStartTime) {
        return;
      }
    }
    if (info.view.type === 'dayGridMonth') {
      alert('La réservation de rendez-vous n\'est pas possible dans la vue Mois.\nVeuillez utiliser la vue Semaine ou Jour pour réserver un créneau.');
      return;
    };
    if (info.date.getTime() < maintenant){
      return;
    } else if (info.date.getTime() < deuxJours){
      alert('La réservation d\'un rendez-vous dans les 48 heures n\'est pas possible. Veuillez choisir un créneau ultérieur.');
      return;
    };

    const confirmCreate = window.confirm(`Rendez-vous le ${formatDateTimeFR(start)} et jusqu'à ${formatTimeFR(end)}\n\n Êtes vous sûr de vouloir réserver ce rendez-vous ?\n (cette action est irréversible)`);
    if (confirmCreate) {
      createRdv(start, end);
    }else{
      return;
    };
  };

  // fonction qui gère le click sur un rdv et ouvre 
  // une alerte d'annulation de rdv 
  async function handleEventClick (info) {
    const maintenant = new Date().getTime();
    const deuxJours = (maintenant + 172800000);
    const event = info.event;
    for (let i=0; i<others.length; i++){
      const otherStartTime = new Date(others[i].start).getTime();
      if (event.start.getTime() === otherStartTime) {
        return;
      }
    }
    if (event.start.getTime() < maintenant){
      return;
    }else if (event.start.getTime() < deuxJours){
      alert('L\'annulation d\'un rendez-vous dans les 48 heures n\'est pas possible. Veuillez contacter directement votre conseiller commercial.');
      return;
    };

    const confirmDelete = window.confirm(`Rendez-vous le ${formatDateTimeFR(event.start)} et jusqu'à ${formatTimeFR(event.end)}\n\n Êtes vous sûr de vouloir annuler ce rendez-vous ?\n (cette action est irréversible)`);
    if (confirmDelete) {
      deleteRdv(event.id);
    }else{
      return;
    };
  };

  // fonction qui gère le drop d'un rdv et ouvre 
  // une alerte de modification de rdv 
  async function handleEventDrop (info) {
    const maintenant = new Date().getTime();
    const deuxJours = (maintenant + 172800000);
    if (info.view.type === 'dayGridMonth') {
      alert('La modification de rendez-vous n\'est pas possible dans la vue Mois.\nVeuillez utiliser la vue Semaine ou Jour pour décaler un créneau.');
      info.revert();
      return;
    };
    const newEvent = info.event;
    const oldEvent = info.oldEvent;
    if (oldEvent.start.getTime() < maintenant) {
      info.revert();
      return;
    } else if (newEvent.start.getTime() < maintenant) {
      info.revert();
      return;
    }else if (oldEvent.start.getTime() < deuxJours) {
      alert('La modification d\'un rendez-vous dans les 48 heures n\'est pas possible. Veuillez contacter directement votre conseiller commercial.');
      info.revert();
      return;
    }else if (newEvent.start.getTime() < deuxJours) {
      alert('La modification d\'un rendez-vous dans les 48 heures n\'est pas possible. Veuillez choisir vers un créneau ultérieur.');
      info.revert();
      return;
    };

    const confirmUpdate = window.confirm(`Rendez-vous le ${formatDateTimeFR(oldEvent.start)} et jusqu'à ${formatTimeFR(oldEvent.end)}\n\n Êtes vous sûr de vouloir décaler ce rendez-vous au ${formatDateTimeFR(newEvent.start)} et jusqu'à ${formatTimeFR(newEvent.end)} ?\n (cette action est irréversible)`);
    if (confirmUpdate) {
      updateRdv(oldEvent.id, newEvent.start, newEvent.end);
    }else{
      info.revert();
    };
  };

  // fonction qui gère la requête API vers create_rdv_action.php
  // pour créer un rdv 
  async function createRdv (start, end) {
    try {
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
      const data = await response.json();
      if(data.status ==="success"){
        setSuccessMessage(data.message|| "Creating the RDV succeed !");
        setErrorMessage("");
        loadRdv();
      }else{
        setErrorMessage(data.message || "Creating the RDV failed !");
        setSuccessMessage("");
      };
    } catch (err) {
      console.error("Error :", err)
      setErrorMessage("Server connection error");
      setSuccessMessage("");
    };
  };      

  // fonction qui gère la requête API vers delete_rdv_action.php
  // pour annuler un rdv 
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
      const data = await response.json();
      if(data.status ==="success"){
        setSuccessMessage(data.message || "Deleting the RDV succeed !");
        setErrorMessage("");
        loadRdv();
      }else{
        setErrorMessage(data.message || "Deleting the RDV failed !");
        setSuccessMessage("");
      }
    } catch (err) {
      console.error("Error :", err)
      setErrorMessage("Server connection error");
      setSuccessMessage("");
    };
  };      

  // fonction qui gère la requête API vers update_rdv_action.php
  // pour modifier un rdv 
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
      const data = await response.json();
      if(data.status ==="success"){
        setSuccessMessage(data.message || "Updating the RDV succeed !");
        setErrorMessage("");
        loadRdv();
      }else{
        setErrorMessage(data.message || "Updating the RDV failed !");
        setSuccessMessage("");
      }
    } catch (err) {
      console.error("Error :", err)
      setErrorMessage("Server connection error");
      setSuccessMessage("");
    };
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
        // affichage et fonctions sur les rdv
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
        //controle de l'interaction sur le calendrier
        editable={true}
        eventStartEditable={true}
        eventDurationEditable={false}
        selectable={true}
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
