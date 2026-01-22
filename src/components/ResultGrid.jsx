import React, { useEffect } from 'react'
import { fetchphotos, fetchvideos,fetchGifs} from '../api/mediaApi';
import { setLoading,setQuery,setError,setResults } from '../redux/features/searchSlice';
import { useDispatch, useSelector } from 'react-redux';
import ResultCard from './ResultCard';


const ResultGrid = () => {
    const dispatch = useDispatch();
    const {query,activeTab,results,loading,error}=useSelector((state)=>state.search);
   
useEffect(function(){
    if(!query)return;
        const getData = async()=>{
    try {
        dispatch(setLoading());
        let data;
        if(activeTab==='photos'){
         let response = await fetchphotos(query);
         data = response.results.map((item)=>({
            id:item.id,
            type:'photo',
            title:item.alt_description,
            thumbnail:item.urls.small,
            src :item.urls.full,
            url:item.links.html,
           
         }));
        }
          if(activeTab==='videos'){
         let response = await fetchvideos(query);
         data = response.videos.map((item)=>({
            id: item.id,
            type:'video',
            title : item.user.name || "Untitled",
            thumbnail: item.image,
            src : item.video_files[0].link,
            url : item.url,
        
        }));
        }
         if(activeTab === "gif"){
         let response = await fetchGifs(query);
         data = response.data.map((item) => ({
          id: item.id,
          type: "gif",
          title: item.title || "Untitled",
          thumbnail: item.images?.fixed_height_small?.url || item.images?.preview_gif?.url,
         src: item.images?.original?.url,
            url: item.url,
            
            
}));
        }
        dispatch(setResults(data));
    } catch (err) {
        dispatch(setError(err.message));
      }
    }
    getData();
},[query,activeTab,dispatch]);
   if(error)return <h1>Error</h1> 
   if(loading)return <h1>Loading...</h1>
   
  return (
    <div className='flex flex-wrap w-full gap-6 justify-center overflow-auto px-5  '>
        {results.map(( item,idx)=>{
            return <div key={idx}>
              <ResultCard item={item} />
                </div>
        })}
    </div>
  )
}

export default ResultGrid
