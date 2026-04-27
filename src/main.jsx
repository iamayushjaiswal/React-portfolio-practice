import {createRoot} from "react-dom/client"
import Picture from "./Picture"
import Main from "./Main"
const root=createRoot(document.getElementById("root"))
root.render(
  <>
  <Picture/>
  <Main/>

  </>
)