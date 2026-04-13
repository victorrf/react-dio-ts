import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import gitApi from './api/github';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe("App", () => {
  let login = ''

  it('Deve receber os dados na resposta, caso o usuário exista', async () => {
    jest.spyOn(gitApi, 'getUser').mockResolvedValue({
        login: 'victorrf'
    });

      render(<App />)

      const input = screen.getByRole("textbox")
      const button = screen.getByRole("button", { name: "Entrar" })

      fireEvent.change(input, {
              target: { value: 'victorrf' }
          });

      fireEvent.click(button);

      await waitFor(() => {
        expect(gitApi.getUser).toHaveBeenCalled();
    });

  });

  it('Não deve receber os dados na resposta, caso o usuário não exista', async () => {
      jest.spyOn(gitApi, 'getUser').mockRejectedValue(new Error());
      
      render(<App />);
      
      const input = screen.getByRole("textbox", { name: "User" });
      const button = screen.getByRole("button", { name: "Entrar" });
      
      fireEvent.change(input, {
        target: { value: 'usuario-invalido' }
    });
    
    fireEvent.click(button);
    
    const errorMessage = await screen.findByText('Usuário inválido!');
    expect(errorMessage).toBeInTheDocument();
  });
})

