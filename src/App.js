import { useState } from "react" ;
const API_KEY = "84c68965369de5c230c09e5bbf6551b3";
function App() {
  const [articles, setArticles] = useState([]);
  const [searchQuery, setSearchQuery] =useState("");
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);

  const fetchTopArticles =async () => {
    setLoading(true);
    const res = await fetch (
      `https://gnews.io/api/v4/top-headlines?max=${count}&apikey=${API_KEY}&lang=en`
    );
    const data = await res.json();
    if (data.articles) {
      setArticles(data.articles);
    } else {
      alert("No articles found. Check your API key.");
    }
    setLoading(false);


  };
  const searchArticles = async () => {
    setLoading(true);
    const res = await fetch(
      `https://gnews.io/api/v4/search?q=${searchQuery}&apikey=${API_KEY}&lang=en`

    );
      const data = await res.json();
    if (data.articles) {
      setArticles(data.articles);
    } else {
      alert("No articles found. Try a different keyword.");
    }
    setLoading(false);
    
  };
  return (
    <div style={styles.page}>
      <div style={styles.header}>
  
      <h1 style={styles.headerTitle}>THE DAILY</h1> 
        
        <p style={styles.headerSubtitle}> YOUR NEWS</p>
        </div>
     
      <div style={styles.container}>
        <div style={styles.section}>
          <span style={styles.label}>NUMBER OF ARTICLES</span>
  
        <input 
        type="number"
        value={count}
        onChange={(e)=> setCount(e.target.value)}
        placeholder="How many articles?"
        styles={styles.input}
        />
        <button onClick={fetchTopArticles} style={styles.button}>
          Fetch Articles
        </button>
      </div>
     
      <div style={styles.section}>
        <span style={styles.label}>SEARCH BY KEYWORD/TITLE/AUTHOR</span>
    
        <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="search..."
        style={styles.input}
        />
        <button onClick={searchArticles} style={styles.button}>
          Search
      
        </button>


      </div>

      <hr style={styles.divider} />
       {loading && <p style={{color:"#666", textAlign:"center", letterSpacing:"3px"}}> LOADING...</p>}
<div>
   {articles.map((article, index)=> (
    <div key={index} style={styles.card}>
      {article.image && <img src={article.image} alt="news" style={styles.cardImage} />}
      <div style={styles.cardBody}>
        <h3 style={styles.cardTitle}>{article.title}</h3>
        <p style={styles.cardMeta}>{article?.source?.name || "Unkown"} &nbsp;.&nbsp; {new Date(article.publishedAt).toDateString()}</p>
        <p style={styles.cardDescription}>{article.description}</p>
        <a href={article.url} target="_blank" rel="noreferrer" style={styles.link}>
          READ FULL ARTICLE 
        </a>
        </div> 
        </div>
  ))}
</div>
</div>
</div>
 );

}


const styles = {
  page: {backgroundColor:"0f0f0f", minHeight:"100ch", fontFamily:"'Georgia', serif"},
  header: {backgroundColor:"0f0f0f", boarderBottom:"1px solid #222", padding:"30px 20 px", textAlign:"center"},
  headerTitle: {color:"gray", fontSize:"2.5rem", letterSpacing:"4px", marginTop:"5px"},
  headerSubtitle: {color:"#888", fontSize:"12px", letterSpacing:"4px", margintop:"5px"},
  container: {maxWidth: "750px", margin:"0 auto", padding:" 30px 20 px"},
  label:{color:"#888", fontSize: "11px", letterSpacing:"3px", marginBottom:"8px", display:"block"},
    cardTitle: {color: "white", fontsize:"1.1rem",lineHeight:"1.6", marginBottom:"10px", FontWeight:"400"},
  section: {marginBottom: "15px"},
  label:{ color:"#888", fontSize:"11px", letterSpacing:"3px", marginBottom:"8px", display:"block"},
  divider:{border:"none", borderTop:"1px solid #222", margin: "30px 0"},
  input:{width:"100%", padding:"14px",backgroundcolo:"#1a1a1a" , outline:"none", boxSizing:"border-box" ,borderRadius:"4px", color:"white", fontSize:"15px", border:"1px solid #ccc" },
 button: {width: "100%", padding:"14px", backgroundColor:"white", color:"#0f0f0f", borderRadius: "4px", fontSize:"13px", letterspacing:"3px", cursor:"pointer", marginTop: "8px", fontWeight:"bold"},
card: { backgroundColor: "white", boxShadow:"0 4px 12px rgba(0,0,0,0.08)", borderRadius:"12px", padding:"20px", marginBottom: "20px"},
cardImage: {width: "100%", height:"220px", objectFit:"cover", display:"block"},
cardBody: {padding:"20px"},
cardMeta:{color:"#666", fontsize:"11px", letterSpacing:"2px", marginBottom:"12px"},
cardDescription: {color:"aaa", fontSize:"14px", lineHeight:"1.7", marginBottom:"15px"},
link: {color:"#888", fontSize:"11px", letterSpacing: "2px", textDecoration:"none", borderBottom:"1px solid #444", paddingBottom:"2px"},
};
export default App;
