import LegalPage from "../components/LegalPage.jsx";

const sections = [
  {
    id: "1",
    heading: "1. Coleta de Informações",
    body: (
      <p>
        Coletamos informações fornecidas por você ao utilizar nossos serviços, como nome, e-mail e dados
        de navegação. Não vendemos seus dados para ninguém (nem para aquele seu amigo curioso). Lorem
        ipsum dolor sit amet, consectetur adipisicing elit. Est nulla dolor temporibus esse eos praesentium
        hic. Ipsam, odio! Iure tempora asperiores aliquid ducimus, iusto consequatur recusandae odio veniam
        quis eum.
      </p>
    ),
  },
  {
    id: "2",
    heading: "2. Uso das Informações",
    body: (
      <p>
        Utilizamos suas informações para melhorar sua experiência, personalizar conteúdo e,
        ocasionalmente, enviar aquele e-mail que você provavelmente vai ignorar.
      </p>
    ),
  },
  {
    id: "3",
    heading: "3. Compartilhamento de Dados",
    body: (
      <p>
        Não compartilhamos suas informações pessoais com terceiros, exceto quando exigido por lei (ou por
        ordem judicial, porque aí não tem jeito).
        <br />
        <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus fugiat omnis enim iste, nulla
        sunt soluta quibusdam ratione consectetur cum, quidem ex ipsa modi repellat dolor cumque eius, iusto
        suscipit.
        <br />
        <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus fugiat omnis enim iste, nulla
        sunt soluta quibusdam ratione consectetur cum, quidem ex ipsa modi repellat dolor cumque eius, iusto
        suscipit.
      </p>
    ),
  },
  {
    id: "4",
    heading: "4. Segurança",
    body: (
      <p>
        Adotamos medidas de segurança para proteger seus dados, mas lembre-se: nem a internet é 100%
        segura. Faça sua parte também. Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores,
        earum dignissimos. Veniam beatae distinctio quis esse exercitationem ipsa saepe nulla blanditiis
        fugiat doloremque. Ipsam ea iure quo quasi, necessitatibus quam.
      </p>
    ),
  },
  {
    id: "5",
    heading: "5. Contato",
    body: (
      <p>
        Para dúvidas sobre privacidade, envie um e-mail para: privacidade@seudominio.com Lorem ipsum dolor
        sit amet consectetur adipisicing elit. Eveniet esse exercitationem iusto vero facere ullam delectus
        enim dolorem veritatis ut assumenda molestiae, repellat voluptatum libero perspiciatis veniam
        debitis animi ipsa!
      </p>
    ),
  },
];

export default function Privacy() {
  return <LegalPage title="Políticas de Privacidade" sections={sections} />;
}
