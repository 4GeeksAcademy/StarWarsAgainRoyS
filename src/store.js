export const initialStore = () => {
  return {
    message: null,
    favorites: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_favorite':

      const { name, uid, url, type } = action.payload

      return {
        ...store,
        favorites: [...store.favorites, { name, uid, url, type }]
    
      }
    case 'delete_favorite':

      const {removeName, removeUid, removeUrl} = action.payload

      return {
        ...store, 
        favorites: store.favorites.filter((favorite)=> favorite.url != removeUrl)
      }
    default:
      throw Error('Unknown action.');
  }
}
