export function Personaje(props) {
    return (
        <div>
            <h2>{props.name}
            </h2>
            <h2>Estado: {props.status}
            </h2>

            <hr />
        </div>
    );
}