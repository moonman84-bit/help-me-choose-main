
import { createUseStyles } from 'react-jss';

export const useStyles = createUseStyles({

    maintitle: {
        fontSize: '44px',
        fontFamily: 'SamsungSharpSans',
        textAlign: 'left',
        marginTop: '0',
        lineHeight: '1.08',
        margin: ' 0 0 18px',

        '@media (max-width: 880px)': {
            fontSize: '30px',
            textAlign: 'center'
        },
    },
    maintext: {
        fontSize: '1.2rem',
        fontFamily: 'SamsungOne',
        textAlign: 'left',
        marginTop: '0',
        marginBottom: '32px',
        '@media (max-width: 880px)': {
            fontSize: '15px',
            textAlign: 'center'
        }

    },

    outerContainer: {

        position: 'relative',

        display: 'flex',


        width: '100%',
        '@media (max-width: 880px)': {
            backgroundColor: '#fff',
            alignItems: 'flex-start'
        }
    },
    innerContainer: {
        // padding: '32px 16px'
    },
    fullquizContainer: {
        maxWidth: '1180px',
        width: '100%',
        margin: '0 auto',
        '@media (max-width: 880px)': {
            maxWidth: '420px'
        }
    },
    quizContainer: {
        width: '100%',
        maxWidth: '880px',
        marginLeft: 'auto',
        marginRight: 'auto',
        // backgroundColor: '#fff',
        // backgroundColor: '#f5f5f7',
        borderRadius: '24px',
        display: 'flex',
        height: 'auto',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',

    },
    outerWelcomeContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '24px',
        justifyContent: "space-evenly",
        width: '100%',

        '@media (max-width: 880px)': {
            flexDirection: 'column-reverse',
            gap: '0'
        }

    },


    welcomeContainer: {

        justifyItems: 'flex-start',
        padding: '64px 72px',
        backgroundColor: '#fff',
        borderRadius: '24px',
        boxShadow: '0 1px 2px rgba(0, 0, 0, .04)',
        maxWidth: '680px',
        width: '100%',
        flex: '1',
        flexBasis: '50%',
        '@media (max-width: 880px)': {
            padding: ' 34px 26px',
            maxWidth: 'none',
            borderRadius: '24px',
            margin: '14px',
            width: 'auto'
        }
    },
    welcomeImageContainer: {
        '@media (max-width: 880px)': {
            paddingTop: '24px;'
        },
        width: '100%',
        flex: '1',
        flexBasis: '50%'
    },
    imageContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',

        '& img': {
            width: '100%',
            maxWidth: '520px',
            borderRadius: '16px',
            '@media (max-width: 880px)': {
                maxWidth: '320px'
            }
        }
    },
    navigationButtonContainer: {
        display: 'flex',
        gap: '20px',
        marginTop: '24px',
        '@media (max-width: 880px)': {
            width: '100%'
        }
    },

    buttonstyles: {
        borderColor: 'transparent !important',
        color: '#fff !important',
        backgroundColor: '#2189ff',
        padding: '15px 34px',
        borderRadius: '999px',
        fontSize: '16px',
        cursor: 'pointer',
         fontFamily: 'SamsungOne',
        fontWeight: 'bold',
        textAlign: 'center',
        '@media (max-width: 880px)': {
            width: '100%'
        },
        "&:disabled": {
            backgroundColor: '#bcdcff !important',
            cursor: 'not-allowed !important'
        },
        "&:hover": {
            backgroundColor: '#0f6fe0',
            transform: 'translateY(-1px)'
        }

    },
    questionsContainer: {
        width: '100%',
        boxSizing: 'border-box',
        maxWidth: '100%',
        padding: '48px 56px 56px',
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '20px',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: '20px',

        "& h2": {

            margin: '0 0 18px',
            fontFamily: 'SamsungSharpSans',
            fontWeight: 'bold',
            fontSize: '20px',
            alignSelf: 'flex-start',
            lineHeight: '1.2',
            // animation: '$riseIn .42s ease-out both',
            // animationDelay: '.02s',
            '@media (max-width: 880px)': {
                fontSize: '22px'
            }

        },
        '@media (max-width: 880px)': {

            padding: '28px 22px 40px',
            boxShadow: 'none',
            gap: '18px'
        }
    },
    buttoncontainer: {
        display: 'flex',
        alignContent: 'center',
        justifyContent: 'center',
        // maxWidth: '560px',
        width: '100%',
        animation: '$riseIn .42s ease-out both',
        '& :nth-child(1)': {
            animationDelay: '.05s'
        },
        '& :nth-child(2)': {
            animationDelay: '.11s'
        },
        '& :nth-child(3)': {
            animationDelay: '.17s'
        }
    },
    questionLabel: {
        border: '1.5px solid #dcdcdc',
        borderRadius: '10px',
        padding: '22px 26px',
        width: '100%',
        cursor: 'pointer',
        backgroundColor: '#fff',
        fontFamily: 'SamsungOne',
        textAlign: 'left',
        '&:hover': {
            borderColor: '#b5b5b5'
        },
        '@media (max-width: 880px)': {
            padding: '18px 20px',
            fontSize: '15px'
        }

    },
    questionInput: {
        display: 'none',
        "&:checked + label": {
            border: '2px solid #2089ff',
        }
    },
    resultspageoutercontainer: {
        // padding: '32px 16px'
    },
    resultsContainer: {

        // maxWidth: '880px',
        boxShadow: '0 1px 2px rgba(0, 0, 0, .04)',
        padding: '48px 56px 56px',


        backgroundColor: '#fff',
        borderRadius: '20px',
        display: 'flex',
        height: 'auto',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        "& h2": {
            fontFamily: 'SamsungSharpSans'
        },
        '@media (max-width: 880px)': {
            borderRadius: 0,
            padding: '28px 22px 40px',
            boxShadow: 'none'
        }

    },
    finalScoreContainer: {
        paddingLeft: '20px',
        paddingRight: '20px'
    }
    ,

    finalScoreText: {
        fontSize: '80px',
        padding: '0',
        margin: '0',
        fontFamily: 'SamsungSharpSans'

    },
    recommendedProductText: {
        fontSize: '24px',
        fontFamily: 'SamsungOne'
    },
    suggestedProductsContainer: {
        flexDirection: 'row',
        display: 'flex',
        gap: '20px',
        marginTop: '20px',
        maxWidth: '900px'
    },
    voucherCodeText: {
        fontSize: '50px',
        marginTop: '20px',
        fontFamily: 'SamsungSharpSans'
    },
    questionNumberTitle: {
        fontSize: '18px',
        marginTop: '10px',
        marginBottom: '10px',
        padding: '0',
        fontFamily: 'SamsungSharpSans'
    },
    TabButtonContainer: {

        display: 'flex',
        width: '100%',
        justifyContent: 'space-evenly',
        gap: '20px',
        marginBottom: '40px',
        transition: 'border-color .18s ease, box-shadow .18s ease, transform .12s ease',
        '@media (max-width: 880px)': {
            gap: '8px',
            marginBottom: '28px',
            overflow: 'auto',
            paddingBottom: '10px',
            scrollbarWidth: 'thin',
            scrollbarColor: '#2089ff transparent'
        }
    },
    buttonStyle: {
        backgroundColor: 'transparent',
        border: '2px solid #E9E9E9',
        borderRadius: '60px',
        color: '#000',
        textAlign: 'center',
        fontSize: '16px',
        fontFamily: 'SamsungSharpSans',
        padding: '12px 32px',
        width: '100%',
        maxWidth: '265.33px'

    },
    activebuttonStyle: {
        backgroundColor: 'transparent',
        border: '2px solid #2189FF',

        color: '#000',
        borderRadius: '60px',
        fontSize: '16px',
        fontFamily: 'SamsungSharpSans',
        padding: '12px 32px',
        textAlign: 'center',
        width: '100%',
        maxWidth: '265.33px'


    },


    tabbuttonStyle: {
        backgroundColor: 'transparent',
        border: '1.5px solid #dcdcdc;',
        borderRadius: '60px',
        color: '#000',
        cursor: 'pointer',
        fontSize: '18px',
        fontFamily: 'SamsungSharpSans',
        padding: '18px 20px',
        width: '100%',
        lineHeight: '1.25',
        textAlign: 'center',
        //maxWidth: '265.33px',
        '@media (max-width: 880px)': {
            minWidth: 0,
            padding: '10px 8px',
            fontSize: '13px'
        }

    },
    tabactivebuttonStyle: {
        backgroundColor: 'transparent',
        border: '2px solid #2189FF',
        borderRadius: '999px',
        color: '#000',
        cursor: 'pointer',
        fontSize: '18px',
        fontFamily: 'SamsungSharpSans',
        padding: '18px 20px',
        width: '100%',
        lineHeight: '1.25',
        animation: ' $pop .28s ease',
        textAlign: 'center',
        '@media (max-width: 880px)': {
            minWidth: 0,
            padding: '10px 8px',
            fontSize: '13px'
        }


    },
    tabContainer: {
        display: 'flex',
        width: '100%',

    },
    previousQuestionButtonContainer: {
        display: 'flex',
        justifyContent: 'flex-start',
        width: '100%'
    },

    previousQuestionButton: {
        backgroundColor: '#fff',
        border: 'none',
        fontSize: '14px',
        display: 'flex',
        cursor: 'pointer',
        gap: '10px',
        color: '#9a9a9a;',
        transition: 'color .15s ease, transform .15s ease',
        "&:hover": {
            color: "#666",
            transform: 'translateX(-2px)'
        },
        '& svg': {
            // paddingRight: '15px'
        }

    },
    loadingcontainer: {
        width: '100%',
        maxWidth: '880px',
        margin: '0 auto',
        backgroundColor: '#fff',
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '760px',
        justifyContent: 'center',
        alignItems: 'center',
        '@media (max-width: 880px)': {
            minHeight: '560px',
        },
        "& h2": {
            fontSize: "34px",
            textAlign: 'center',
            fontFamily: 'SamsungSharpSans',
            animation: '$pulse 2.2s ease-in-out infinite .5s',
            lineHeight: '1.18',
            margin: ' 0 0 40px',
            maxWidth: '560px',
            '@media (max-width: 880px)': {
                fontSize: '26px'
            }
        }
    },
    loadingimage: {
        display: 'flex',
        width: '100%',
        justifyContent: 'center',
        animation: '$floaty 1.8s ease-in-out infinite',
        "& svg": {
            maxWidth: '150px',
            margin: ' 0 auto',


        }
    },
    '@keyframes spin': {
        to: {
            transform: 'rotate(360deg)',
        }
    },
    '@keyframes pulse': {
        '0%,100%': {
            opacity: 1,
        },
        '50%': {
            opacity: 0.55,
        }

    },

    '@keyframes floaty ': {
        '0%,100%': {
            transform: 'translateY(0)'
        },
        '50%': {
            transform: 'translateY(-8px)'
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
    '@keyframes riseIn': {
        from: {
            opacity: '0',
            transform: 'translateY(12px)'
        },
        to: {
            opacity: '1',
            transform: ' translateY(0)'
        }
    },
    '@keyframes slideOutLeft': {
        from: {
            opacity: 1,
            transform: 'translateX(0)',
        },
        to: {
            opacity: 0,
            transform: 'translateX(-34px)'
        }
    },
    '@keyframes slideOutRight': {
        from: {
            opacity: 1,
            transform: 'translateX(0)',
        },
        to: {
            opacity: 0,
            transform: 'translateX(34px)'
        }
    },
    '@keyframes slideInRight': {
        from: {
            opacity: 0,
            transform: 'translateX(40px)'
        },
        to: {
            opacity: '1',
            transform: 'translateX(0)'
        }
    },
    '@keyframes slideInLeft': {
        from: {
            opacity: '0',
            transform: 'translateX(-40px)'
        },
        to: {
            opacity: '1',
            transform: 'translateX(0)'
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
    '@keyframes pop': {
        '0%': {
            transform: 'scale(1)'
        },
        '45%': {
            transform: 'scale(1.012)'
        },
        '100%': {
            transform: 'scale(1)'
        }
    },
    slideInLeft: {

        animation: '$slideInLeft .34s ease-out both'
    },
    slideInRight: {
        animation: '$slideInRight .34s ease-out both'
    },
    slideOutLeft: {
        animation: '$slideOutLeft .26s ease forwards'
    },
    slideOutRight: {
        animation: '$slideOutRight .26s ease forwards'

    },
    loadingring: {
        width: '54px',
        height: '54px',
        borderRadius: '50%',
        border: '3px solid #e9eef7',
        borderTopColor: '#2189FF',
        animation: '$spin .9s linear infinite',
        margin: '30px auto 0'
    },
    loadingspinner: {
        marginTop: '20px'
    },
    sectionenter: {
        animation: '$screenIn .5s ease-out both'
    },
    recommendedchoice: {
        display: 'block',
        fontSize: '13px',
        fontWeight: '700',
        color: '#2189FF',
        marginBottom: '3px',
        '@media (max-width: 880px)': {
            fontSize: '10px',
            marginBottom: '2px'
        }

    },
    surroundingContainer: {
        display: 'contents'
    },
    svgstyles: {}




})
