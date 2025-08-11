import styles from './styles.module.css';

export default function CardSobreMim(){
    return(
        <>  
        <div className={styles.card}>
            <div className={styles.imagemFundo}></div>

            <div className={styles.fotoCard}>
                <div className={styles.imgFoto}></div>
            </div>

            <div className={styles.sobreMim}>
                 <h2>Bruno Fortuna Cabo</h2>
                 <h3>Dev Front-end</h3>
            </div>
        </div>
        </>
    )
}