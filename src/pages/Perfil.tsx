import { useEffect, useState } from "react";
import getCursosGitHub from "../api/cursos";
import Layout from "../components/Layout/Layout";
import Table from "../components/Table/Table";
import { useParams } from "react-router-dom";

interface ITech {
    tech: string,
    tipo: string
}

const Perfil = () => {

    const { user } = useParams() as { user: string };

    const [cursos, setCursos] = useState<ITech[]>([]);

    useEffect(() => {
        const fetchCursos = async () => {
            const data = await getCursosGitHub(user);
            setCursos(data);
        };

        fetchCursos();
    }, [user]);

    return (
        <Layout>
            <Table data={cursos}/>
        </Layout>
    );
}

export default Perfil;