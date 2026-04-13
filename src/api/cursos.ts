import axios from "axios";

const getCursosGitHub = async (user: string) => {
    try {
        const resposResponse = await axios.get(`https://api.github.com/users/${user}/repos`);

        const repos = resposResponse.data;

        const languagesPromises = repos.map((repo: any) => axios.get(repo.languages_url));

        const languagesResponses = await Promise.all(languagesPromises);

        const allLanguages = languagesResponses.flatMap(res => Object.keys(res.data));

        const uniqueLanguages = [...new Set(allLanguages)];

        const getTipo = (tech: string) => {
            const frontend = ["JavaScript", "TypeScript", "HTML", "CSS", "React"];
            
            if (frontend.includes(tech)) {
                return "Frontend";
            }

            return "Backend";
        };

        const cursos = uniqueLanguages.map(lang => ({
            tech: lang,
            tipo: getTipo(lang)
        }));

        return cursos;
    } catch (error) {
        return [];
    }
};

export default getCursosGitHub;