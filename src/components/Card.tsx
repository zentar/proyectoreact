interface CardProps {
  children: React.ReactNode;
}
function Card(props: CardProps) {
  const { children } = props;
  return (
    <div className="card" style={{ width: "350px" }}>
      <div className="card-body">{children}</div>
    </div>
  );
}

interface CardBodyProps {
  titulo: string;
  texto: string;
}

export function CardBody(props: CardBodyProps) {
  const { titulo, texto } = props;
  return (
    <>
      <h4 className="card-title">{titulo}</h4>
      <p className="card-text">{texto}</p>
      <a href="#" className="btn-solid theme-primary">
        Go somewhere
      </a>
    </>
  );
}

export default Card;
