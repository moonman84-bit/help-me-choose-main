import { createUseStyles } from 'react-jss';

export const outerStyles = createUseStyles({

    "& *": {
        boxSizing: 'border - box'
    },
    mainContainer: {
        padding: '32px 16px',
        minHeight: '0',
        backgroundColor: '#F7F7F7',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',

        '@media (max-width: 880px)': {
            backgroundColor: '#fff',
            alignItems: 'flex-start',
            padding: '0'
        }
    }

})

