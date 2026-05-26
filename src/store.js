export const initialStore=()=>{
  return{
    contactList: []
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'LOAD_CONTACTS':

      const { contactsData } = action.payload

      return {
        ...store,
        contactList: contactsData
      };
    default:
      throw Error('Unknown action.');
  }    
}
