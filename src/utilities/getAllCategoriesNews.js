export const getAllCategoriesNews = async(name)=>{
const res = await fetch(`http://localhost:5000/news?category=${name}`,{
    cache: "no-store"
});
const data = await res.json()
return data;
}