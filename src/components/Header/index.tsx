import styles from './styles.module.css';

export default function Header(){
    return(
        <header className={styles.header}>
            <img src="../../../logoInHeader.svg"/>
            <h1>Feed</h1>
        </header>
    )
}