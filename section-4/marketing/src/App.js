import { Switch, Route, BrowserRouter } from "react-router-dom";
import { StylesProvider } from "@material-ui/styles";

import Landing from "./components/Landing";
import Pricing from "./components/Pricing";

export default () => {

  // const [value, setValue] = useState('');
  // const [searchText, setSearchText] = useState('');


  // useEffect(() => {
  //   fetch('https://jsonplaceholder.typicode.com/posts')
  //     .then(response => response.json())
  //     .then(data => {
  //       // Handle the fetched data
  //     });
  // }, [searchText]);
  

  // const handleChange = (e) => {
  //   setValue(e.target.value);

  //   setTimeout(() => {
  //     setSearchText(value);
  //   }, 500);
  // }

 return(
  <div>

    <input onChange={handleChange} value={value} />





    <StylesProvider>
      <BrowserRouter>
        <Switch>
          <Route exact path="/pricing" component={Pricing} />
          <Route path="/" component={Landing} />
        </Switch>
      </BrowserRouter>
    </StylesProvider>
  </div>
  )
};
