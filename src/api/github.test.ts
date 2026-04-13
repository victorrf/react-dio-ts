import axios from "axios";
import gitApi from "./github";

jest.mock("axios");
const axiosMock = axios as jest.Mocked<typeof axios>

describe("gitApi", () => {
    it("Deve retornar login e id do usuário", async () => {
        axiosMock.get = jest.fn().mockResolvedValue({ data: {
            login: "victorrf",
            id: "123456"
        }})

        const response = await gitApi.getUser("victorrf")
        expect(response).toMatchObject({
            login: "victorrf",
            id: "123456"
        })
    })

    it("Deve retornar a mensage de usuário não encontrado", async () => {
        axiosMock.get = jest.fn().mockResolvedValue({ data: {
            message: "Not Found"
        }})

        const response = await gitApi.getUser("usuario-invalido")
        expect(response).toMatchObject({
            message: "Not Found"
        })
    })
})