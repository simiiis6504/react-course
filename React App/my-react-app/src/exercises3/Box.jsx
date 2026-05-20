import styles from "./Box.module.css";

function Box({ color = "#f4f3ec", label, value }) {

    const inlineStyle = {
        backgroundColor: color,
    };

    return (
        <div className={styles.box} style={inlineStyle}>
            <h2>{label}</h2>
            <p>{value}</p>
        </div>
    );

     }

     export default Box;