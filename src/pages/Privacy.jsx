import LegalPage from "../components/LegalPage.jsx";

const sections = [
  {
    id: "1",
    heading: "1. Coleta de Informações",
    body: (
      <p>
        Este é um portfólio, não um serviço com cadastro: não há conta de usuário nem banco de dados
        de visitantes. As únicas informações que chegam até mim são as que você decide enviar pelo
        formulário de contato (nome e mensagem) ou pelos links de e-mail e WhatsApp, além de dados
        técnicos anônimos que a hospedagem registra automaticamente, como endereço IP, tipo de
        navegador e páginas visitadas.
      </p>
    ),
  },
  {
    id: "2",
    heading: "2. Uso das Informações",
    body: (
      <p>
        Uso o que você envia apenas para responder à sua mensagem e continuar a conversa. Não crio
        perfis de navegação, não vendo dados e não envio newsletter sem pedir. Os registros técnicos
        da hospedagem servem para manter o site no ar e entender erros de acesso de forma agregada.
      </p>
    ),
  },
  {
    id: "3",
    heading: "3. Compartilhamento de Dados",
    body: (
      <p>
        Não compartilho suas informações com terceiros, exceto quando exigido por lei ou por ordem
        judicial. Vale lembrar que os serviços que você escolhe usar para falar comigo (WhatsApp,
        e-mail, GitHub, Instagram ou Discord) têm suas próprias políticas de privacidade, que ficam
        fora do meu controle.
      </p>
    ),
  },
  {
    id: "4",
    heading: "4. Segurança",
    body: (
      <p>
        Adoto cuidados básicos para proteger o site e os dados que recebo, mas nenhuma transmissão na
        internet é 100% segura. Evite enviar informações sensíveis (documentos, senhas, dados
        financeiros) pelo formulário. Se algo der errado, me avise o quanto antes para eu tentar
        resolver.
      </p>
    ),
  },
  {
    id: "5",
    heading: "5. Contato",
    body: (
      <p>
        Para dúvidas, solicitações sobre seus dados ou remoção de mensagens que você enviou, escreva
        para arielro197@gmail.com. Respondo assim que possível e, normalmente, apago conversas de
        contato depois que não são mais necessárias.
      </p>
    ),
  },
];

export default function Privacy() {
  return <LegalPage title="Políticas de Privacidade" sections={sections} />;
}
