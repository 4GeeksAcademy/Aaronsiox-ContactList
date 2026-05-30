import React, { useState, useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import ContactCard from "../components/contactCard.jsx";

export const Home = () => {
	const [contacts, setContacts] = useState([]);
	const [newContact, setNewContact] = useState("");
	
	
	const fetchContacts = () => {
		fetch('https://playground.4geeks.com/contact/agendas/MrMartinezTabata/', {
			method: "GET",
			headers: {
						"Content-Type": "application/json"
					}
				})
			.then (resp => {
				if (!resp.ok) {
					fetch('https://playground.4geeks.com/contact/agendas/MrMartinezTabata/', {
						method: "POST",
						headers: {
							"Content-Type": "application/json"
						},
						body: JSON.stringify({})
			})
					throw new Error(`HTTP error! status: ${resp.status}`);
				}
				return resp.json()
			})
			.then (contactsData =>{
				dispatch({type: "LOAD_CONTACTS", payload: {contactsData: contactsData.contacts}})
				
			})
			.catch  (error => {
				console.error("Error fetching contacts:", error);
			})
	}
	
  const {store, dispatch} =useGlobalReducer()
	
  useEffect(() => {
		fetchContacts()
	}, [])

	return (
		<div className="text-start mt-5">
			{store.contactList && store.contactList.map((item)=> {
				return (
					<ContactCard
						key={item.id}
						id={item.id}
						name={item.name}
						phone={item.phone}
						email={item.email}
						address={item.address}
					/>
				);
			})}
		</div>
	);
}
