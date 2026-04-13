import { useState, MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import gitApi from "../api/github";

const Home = () => {

    const [user, setUser] = useState("");
    const [invalid, setInvalid] = useState(false);

    const navigate = useNavigate();

    const handleClick = async (event: MouseEvent) => {
        event.preventDefault();

        if(user.length === 0) {
            alert("Por favor, informe um usuário");
            return;
        }

        try {
            const response = await gitApi.getUser(user);

            navigate(`/${response.login}`);
        
        } catch (error) {
            setInvalid(true);
        }
    };

    return (
        <Layout>
            <div className="col-4 m-auto">
                <h1>Login</h1>
                <div className="mb-3">
                    <label htmlFor="gitUser" className="form-label">Usuário do Github</label>
                    <input 
                        type="text"
                        className="form-control" 
                        id="gitUser"
                        aria-label="User"
                        aria-describedby="userHelp" 
                        value={user}
                        onChange={event => {
                            setUser(event.target.value);
                            setInvalid(false);
                        }}
                    />
                    <div id="userHelp" className="form-text">
                        Informe seu usuário do github
                    </div>
                    {
                        invalid && (
                            <div id="userHelp" className="form-text text-danger">
                                Usuário inválido!
                            </div>
                        )
                    }
                </div>
                <button onClick={handleClick} type="button" className="btn btn-primary">Entrar</button>
            </div>
        </Layout>
    );
}

export default Home;