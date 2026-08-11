
import { createUseStyles } from 'react-jss';

export const useStyles = createUseStyles({
    productCardsContainer: {
        display: 'flex',
        gap: '20px',
        justifyContent: 'space-evenly',
        width: '100%',
        //animation: '$tabIn .3s ease-out  both',
        '@media (max-width: 880px)': {
            flexDirection: 'column',
            // padding: '0 16px'
        }
    },
    productCardWrapper: {
        display: 'flex',
        flexDirection: 'column',
        // border: '2px solid #2089ff'
    },
    productImageContainer: {
        width: '100%',
        height: 'auto',
        aspectRatio: '1 / 1',
        maxWidth: '534px',
    },
    productMemoryContainer: {
        // width: '100%',
        marginBottom: '20px',
    },
    productTitle: {
        fontFamily: 'SamsungSharpSans, arial, sans-serif;',
        fontSize: '40px',
        fontWeight: 'bold',
        margin: ' 4px 0 14px',
        '@media (max-width: 880px)': {
            fontSize: '30px'
        }

    },
    productPriceSubheading: {
        fontFamily: 'SamsungSharpSans, arial, sans-serif;',
        fontSize: '18px',
        margin: '0 0 26px'
    },
    productInformationContainer: {
        justifyItems: 'flex-start',
        width: '100%',
         maxWidth: '534px',
        '@media (max-width: 880px)': {
            //paddingBottom: '80px'
        }
    },
    productDescriptionBox: {
        padding: '24px 26px',
        backgroundColor: '#F5F7FE',
        // width: '100%',
        marginBottom: '30px',
        // maxWidth: '360px',
        justifyItems: 'flex-start',

    },
    productDescriptionText: {
        fontFamily: 'SamsungOne',
        fontSize: '16px',
        fontWeight: '700',
        textAlign: 'left',
        margin: '0 0 14px'

    },
    productDescriptionSubText: {
        fontSize: '14px',
        fontFamily: 'SamsungOne',
        lineHeight: '1.4',
        color: '#3a3a3a',
        margin: '0 0 14px'
    },
    productDescriptionList: {
        listStyle: 'disc',
        listStyleType: 'disc',
        paddingLeft: '16px',
        marginTop: '0',
        marginBottom: '9px',
        fontSize: '14px',
        fontFamily: 'SamsungOne',
        "& li": {
            listStyle: 'disc',
            listStyleType: 'disc',
            textAlign: 'left',
            lineHeight: '1.2',
            marginBottom: '9px',
            color: '#1c1c1c'
        }
    },

    productColorTitle: {
        fontFamily: 'SamsungOne',
        fontSize: '17px',
        fontWeight: '700',
        textAlign: 'left',
        marginTop: '20px',
        marginBottom: '12px'
    },
    productMemoryTitle: {
        fontFamily: 'SamsungOne',
        fontSize: '17px',
        fontWeight: '700',
        textAlign: 'left',
        marginTop: '20px',
        marginBottom: '12px'
    },

    productCard_Content: {
        backgroundColor: '#fff',
    },
    productCard_Title_Wrapper: {
        paddingRight: '5px',
        paddingLeft: '5px',
    },
    productCard_Title: {
        fontFamily: 'SamsungSharpSans, sans- serif',
        marginBottom: '16px',
        lineHeight: '18px',
        // fontSize: 'calc(min(1.52777778vw, 22px))',
        fontSize: '14px',
        height: '36px',
        /* Limit to 2 lines */
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        lineClamp: '2',
        webkitBoxOrient: 'vertical'

    },
    productCard_Color_Wrapper: {
        height: 'auto',
        marginBottom: '24px',
        "& $selectedColorName": {
            display: 'block',
            marginBottom: '12px',
            fontSize: '14px',
            textAlign: 'left',
            fontFamily: 'SamsungOne',
        },
        "& $productColors": {
            display: 'flex',
            gap: '8px',
            marginBottom: '16px',
            flexWrap: 'wrap',
            margin: '0',
            padding: '0',
            verticalAlign: 'top',
            listStyle: 'none',
            '@media (max-width: 880px)': {
                gap: '14px'
            }
        },
        "& $productColor": {
            position: "relative",
            padding: "2px",
            borderRadius: "50%",
            boxSizing: "border-box",
            border: "1px solid transparent",
            width: "30px",
            height: "30px",
            // padding: "0.20833333vw",
            // width: "32px",
            // height: "32px",
            // padding: "2px",
            '@media (max-width: 880px)': {
                padding: '0'
            },

            "& span": {
                border: "0.5px solid rgba(0, 0, 0)",
                width: "100%",
                height: "100%",
                display: "block",
                borderRadius: "50%",
            },

            "&:after": {
                content: '""', // ✅ must be in quotes
                display: "none",
                position: "absolute",
                left: "-1px",
                top: "-1px",
                right: "-2px",
                bottom: "-2px",
                //border: "1px solid #000",
                boxShadow: '0 0 0 2px #fff, 0 0 0 4px #2189FF',

                borderRadius: "50%", // ✅ single %, not %%
            },

            // ✅ show ring when button has class "selected"

        },
        "& $productColor.selected": {

            "&:after": {
                display: "block",
            }
        }





    },

    featuresContainer: {
        marginBottom: '30px',
        "& h3": {
            fontSize: '16px',
            margin: '0 0 16px',
            fontWeight: 'bold',
            fontFamily: 'SamsungSharpSans'
        }
    },
    featureList: {
        display: 'flex',
        listStyle: 'none',
        margin: 0,
        flexDirection: 'column',
        gap: '9px',
        paddingLeft: 0,
        ' & li': {
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            '& img': {
                width: '26px',
                height: '26px',
                flex: '0 0 26px',
                objectFit: 'contain'
            },
            '& svg': {
                  width: '26px',
                height: '26px',
                flex: '0 0 26px',
                objectFit: 'contain'
            }
        }
    },
    featureText: {
        fontSize: '14px',
        lineHeight: '1.3',
        color: '#1c1c1c'
    },
    productSizes: {

        margin: '0',
        padding: '0',
        marginBottom: '34px',
        display: 'flex',
        gap: '14px',
        flexWrap: 'wrap',
        '& li': {
            // width: "74px",
            // height: "36px",
            listStyle: 'none',
            margin: '0',
            padding: '0'

        },
        '& $productSize': {
            width: '100%',
            backgroundColor: '#fff',
            border: '1.5px solid #dddddd',
            borderRadius: '8px',
            color: '#000',
            //fontWeight: 'bold',
            // fontSize: 'calc(min(0.97222222vw, 14px))',
            fontSize: '15px',
            padding: ' 13px 26px',
            textAlign: 'center',
            '&:hover': {
                borderColor: '#b5b5b5',
                cursor: 'pointer'
            },
            '&.disabled': {
                opacity: '0.5',
                cursor: ' not-allowed'
            }
        },
        '& $productSize.memoryselected': {
            border: '2px solid #2189FF',
            boxShadow: 'none',
            fontWeight: 'bold',
            background: '#fff'
        }
    },
    prices: {
        height: '48px',
        '& $price': {
            // fontSize: 'calc(min(1.52777778vw, 22px))',
            fontSize: '18px',
            fontWeight: 'bold',
            fontFamily: 'SamsungSharpSans, arial, sans-serif',
            display: 'block',
            marginBottom: '0.06944444vw',
            textAlign: 'left'
        }
    },
    buybuttonsContainer: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        marginBottom: '32px',
        position:'relative',
        //maxWidth: '392px'
        '@media (max-width: 880px)': {
            // position: 'fixed',
            // left: '0',
            // right: '0',
            // bottom: '0',
            // zIndex: '50',
            flexDirection: 'row',
            marginBottom: 0,
            justifyContent: 'space-evenly',
            backgroundColor: '#fff',
            borderTop: '1px solid #e6e6e6',
            padding: '12px 16px',
            gap: '10px'
        }

    },
    buynowButtonContainer: {
        display: 'flex',
        marginBottom: '14px',
        '@media (max-width: 880px)': {
            marginBottom: '0',
            width: '100%',

        }
    },
    buynowButton: {
        backgroundColor: '#000',
        color: '#fff',
        padding: '17px',
        borderRadius: '999px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        border: ' none',
        cursor: 'pointer',
        fontWeight: '700',
        fontSize: '16px',
        transition: 'background .15s, opacity .15s, transform .05s',
        textDecoration: 'none',
        textAlign: 'center',
        '@media (max-width: 880px)': {
            fontSize: '15px',
            padding: '15px 12px',
            flex: '1 1 58%'
        }

    },
    learnMoreButtonContainer: {
        display: 'flex',
        '@media (max-width: 880px)': {

            width: '100%'
        }
    },
    learnMoreButton: {
        border: '1.5px solid #000',
        backgroundColor: '#fff',
        color: '#000',
        padding: '17px',
        borderRadius: '999px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',

        cursor: 'pointer',
        fontWeight: '700',
        fontSize: '16px',
        transition: 'background .15s, opacity .15s, transform .05s',
        textDecoration: 'none',
        textAlign: 'center',
        '@media (max-width: 880px)': {
            fontSize: '15px',
            padding: '15px 12px',
            flex: '1 1 42%'
        }

    },
    '@keyframes tabIn': {
        from: {
            opacity: '0',
            transform: 'translateY(8px)'
        },
        to: {
            opacity: '1',
            transform: 'translateY(0)'
        }
    },
    '@keyframes tabOut': {
        from: {
            opacity: '1',
            transform: 'translateY(0)'
        },
        to: {
            opacity: '0',
            transform: 'translateY(6px)'
        }
    },
    '@keyframes screenIn': {
        from: {
            opacity: ' 0',
            transform: 'translateY(14px)'
        },
        to: {
            opacity: '1',
            transform: 'translateY(0)'
        }
    },
    sectionenter: {
        animation: '$screenIn .5s ease-out both'
    },
    selectedColorName: {},
    productColors: {},
    productColor: {},
    productSize: {},
    price: {},
    selected: {

    },
    memoryselected: {}





})