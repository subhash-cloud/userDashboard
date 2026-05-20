import react from "ract";
import style from "./style.css";

function Login() {


  return (
    <>
    <div className={style.css}>
      <form  >
        <input name="email" placeholder="email" />
        <input name="password"  placeholder="password"/>

        <button type="submit">Login</button>
      </form>
    </div>
    
    </>
  );
}

export default Login;
