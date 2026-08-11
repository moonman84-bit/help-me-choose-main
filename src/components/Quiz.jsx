import React from 'react'
import { useState, useEffect } from "react";
//import { createUseStyles } from 'react-jss'

import ProductCards from './ProductCards';
import '../css/fonts.css';
import translationdata from '../data/base_uk.json';
import { useStyles } from '../styles/mainstyles.ts';
import { SegmentedProgress } from './SegmentedProgress.jsx';
import 'animate.css';
import StartPageImage from '../assets/Start_page_image.jpg';
import LoadingSVG from '../assets/loading.svg'

const Quiz = ({ children }) => {

    const classes = useStyles()
    const [screen, setScreen] = useState("welcome");
    const [step, setStep] = useState(0);
    const [recommendedTab, setRecommendedTab] = useState(null);
    const [answers, setAnswers] = useState({});

    const tabs = [
        { id: 'Fold8Ultra', label: 'Galaxy Z Fold8 Ultra', tracking:'galaxy z fold8 ultra' },
        { id: 'Fold8', label: 'Galaxy Z Fold8', tracking:'galaxy z fold8'},
        { id: 'Flip8', label: 'Galaxy Z Flip8', tracking:'galaxy z flip8'},
    ];
    const [activeTab, setActiveTab] = useState('Fold8Ultra');

    const questionsone = translationdata.question1Choices;
    const questionstwo = translationdata.question2Choices;
    const questionsthree = translationdata.question3Choices;
    const questionsfour = translationdata.question4Choices;
    const questionsfive = translationdata.question5Choices;
    const questionssix = translationdata.question6Choices;

    // FIX 1: Updated total steps count to match all 6 questions
    const totalSteps = 5;

    const nextStep = () => {
        if (step < totalSteps - 1) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 0) setStep(step - 1);
    };

    useEffect(() => {
        if (screen === "loadingresults") {
            const finalScores = calculateTotals();
            //console.log("Calculated Totals:", finalScores);
            const winningCategory = getWinner(finalScores);
            //console.log("Winning Category (with tie-break applied):", winningCategory);

            let winnerTabId = "Fold8Ultra";

            if (winningCategory === "Q8") {
                winnerTabId = "Fold8Ultra";
            }
            else if (winningCategory === "H8") {
                winnerTabId = "Fold8";
            } else {
                winnerTabId = "Flip8";
            }

            setActiveTab(winnerTabId);
            setRecommendedTab(winnerTabId);

            const timer = setTimeout(() => {
                setScreen("results");
            }, 3800);

            return () => clearTimeout(timer);
        }
    }, [screen]);

    const calculateTotals = () => {
        const totals = { Q8: 0, H8: 0, B8: 0 };
        Object.values(answers).forEach(selectedOption => {
            if (selectedOption && totals[selectedOption.category] !== undefined) {
                totals[selectedOption.category] += parseInt(selectedOption.points || 0, 10);
            }
        });
        return totals;
    };

    const getWinner = (totals) => {
        const priorityOrder = ["Q8", "H8", "B8"];
        return priorityOrder.reduce((currentHighest, category) => {
            if (totals[category] > totals[currentHighest]) {
                return category;
            }
            return currentHighest;
        });
    };

    const handleOptionChange = (optionObj) => {
        setAnswers({
            ...answers,
            [step]: optionObj
        });
    };

    const handleFirstQClick = () => { nextStep(); };
    const handleSecondQClick = () => { nextStep(); };
    const handleThirdQClick = () => { nextStep(); };
    const handleFourthQClick = () => { nextStep(); };
    const handleFifthQClick = () => { nextStep(); };
    const handleSixthQClick = () => { nextStep(); };

    const handlePrevious1QClick = () => { prevStep(); };
    const handlePrevious2QClick = () => { prevStep(); };
    const handlePrevious3QClick = () => { prevStep(); };
    const handlePrevious4QClick = () => { prevStep(); };
    const handlePrevious5QClick = () => { prevStep(); };

    if (screen === "welcome") {
        return (
            <div className={classes.outerContainer}>
                <section className={classes.fullquizContainer}>
                    <div className={classes.innerContainer}>
                        <div className={classes.outerWelcomeContainer}>
                            <div className={classes.welcomeContainer}>
                                <h1 className={classes.maintitle}>{translationdata.welcomeTitle}</h1>
                                <p className={classes.maintext}>{translationdata.welcomeText}</p>
                                <div className={classes.navigationButtonContainer}>
                                    <button onClick={() => {
                                        setScreen("quizquestion1");
                                    }} className={classes.buttonstyles} an-ca="option click" an-ac="help me choose tool" an-tr="add service-flagship pdp-option service selector-option_click2" an-la="help me choose:find my foldable">{translationdata.startButtonText}</button>
                                </div>
                            </div>
                            <div className={classes.welcomeImageContainer}>
                                <div className={classes.imageContainer}>
                                    <img src="https://images.samsung.com/is/image/samsung/assets/ie/f2607/buying-guides/help-me-choose/Q8H8B8_KV.jpg" alt="Start page" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
    if (screen === "quizquestion1") {
        return (
            <div className={classes.outerContainer}>
                <section className={`${classes.fullquizContainer} ${classes.sectionenter}`}>
                    <div className={classes.quizContainer}>
                        <div className={`${classes.questionsContainer} `}>
                            <SegmentedProgress totalSteps={totalSteps} currentStep={step} />

                            <h2>{translationdata.question1Title}</h2>

                            {questionsone.map((questionone) => (
                                <div key={questionone.id} className={classes.buttoncontainer}>
                                    <input
                                        type="radio"
                                        name="choice"
                                        id={questionone.id}
                                        value={questionone.value}
                                        checked={answers[step]?.value === questionone.value}
                                        className={classes.questionInput}
                                        onChange={() => handleOptionChange(questionone)}
                                    />
                                    {/* FIX 2: for replaced with htmlFor */}
                                    <label htmlFor={questionone.id} className={classes.questionLabel}>{questionone.option}</label>
                                </div>
                            ))}

                            <div className={classes.navigationButtonContainer} >
                                <button
                                    onClick={() => {
                                        setScreen("quizquestion2");
                                        handleFirstQClick();
                                    }}
                                    className={classes.buttonstyles}
                                    disabled={!answers[step]}
                                >{translationdata.nextquestiontext}</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
    if (screen === "quizquestion2") {
        return (
            <div className={classes.outerContainer}>
                <section className={`${classes.fullquizContainer}`}>
                    <div className={classes.quizContainer}>
                        <div className={classes.questionsContainer}>
                            <SegmentedProgress totalSteps={totalSteps} currentStep={step} />
                            <div className={`${classes.previousQuestionButtonContainer} ${classes.slideInRight}`}>
                                <button
                                    onClick={() => {
                                        setScreen("quizquestion1");
                                        handlePrevious1QClick();
                                    }}
                                    className={classes.previousQuestionButton}>
                                    <svg width="20" height="14" viewBox="0 0 20 14" fill="none"><path d="M7 1 1 7l6 6M1 7h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={classes.svgstyles}></path></svg>
                                    {translationdata.question1Title}
                                </button>
                            </div>

                            <h2 className={classes.slideInRight}>{translationdata.question2Title}</h2>
                            {questionstwo.map((questiontwo) => (
                                /* FIX 3: Added clean key mapping and htmlFor */
                                <div key={questiontwo.id} className={`${classes.buttoncontainer} ${classes.slideInRight} `}>
                                    <input
                                        type="radio"
                                        name="choice"
                                        id={questiontwo.id}
                                        value={questiontwo.value}
                                        checked={answers[step]?.value === questiontwo.value}
                                        className={classes.questionInput}
                                        onChange={() => handleOptionChange(questiontwo)}
                                    />
                                    <label htmlFor={questiontwo.id} className={classes.questionLabel}>{questiontwo.option}</label>
                                </div>
                            ))}
                            <div className={`${classes.navigationButtonContainer} ${classes.slideInRight}`}>
                                <button onClick={() => {
                                    setScreen("quizquestion3");
                                    handleSecondQClick();
                                }} className={classes.buttonstyles}
                                    disabled={!answers[step]}>{translationdata.nextquestiontext}</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
    if (screen === "quizquestion3") {
        return (
            <div className={classes.outerContainer}>
                <section className={`${classes.fullquizContainer} `}>
                    <div className={classes.quizContainer}>
                        <div className={classes.questionsContainer}>
                            <SegmentedProgress totalSteps={totalSteps} currentStep={step} />
                            <div className={`${classes.previousQuestionButtonContainer} ${classes.slideInRight}`}>
                                <button
                                    onClick={() => {
                                        setScreen("quizquestion2");
                                        handlePrevious2QClick();
                                    }}
                                    className={classes.previousQuestionButton}>
                                    <svg width="20" height="14" viewBox="0 0 20 14" fill="none"><path d="M7 1 1 7l6 6M1 7h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={classes.svgstyles}></path></svg>
                                    {translationdata.question2Title}
                                </button>
                            </div>
                            <div className={`${classes.surroundingContainer} `}>
                                <h2 className={classes.slideInRight}>{translationdata.question3Title}</h2>
                                {questionsthree.map((questionthree) => (
                                    /* FIX 3: Added key mapping and htmlFor */
                                    <div key={questionthree.id} className={`${classes.buttoncontainer} ${classes.slideInRight} `}>
                                        <input
                                            type="radio"
                                            name="choice"
                                            id={questionthree.id}
                                            value={questionthree.value}
                                            checked={answers[step]?.value === questionthree.value}
                                            className={classes.questionInput}
                                            onChange={() => handleOptionChange(questionthree)}
                                        />
                                        <label htmlFor={questionthree.id} className={classes.questionLabel}>{questionthree.option}</label>
                                    </div>
                                ))}
                                <div className={`${classes.navigationButtonContainer} ${classes.slideInRight}`}>
                                    <button onClick={() => {
                                        setScreen("quizquestion4");
                                        handleThirdQClick();
                                    }} className={classes.buttonstyles}
                                        disabled={!answers[step]}>{translationdata.nextquestiontext}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
    if (screen === "quizquestion4") {
        return (
            <div className={classes.outerContainer}>
                <section className={`${classes.fullquizContainer} `}>
                    <div className={classes.quizContainer}>
                        <div className={classes.questionsContainer}>
                            <SegmentedProgress totalSteps={totalSteps} currentStep={step} />
                            <div className={`${classes.previousQuestionButtonContainer} ${classes.slideInRight}`}>
                                <button
                                    onClick={() => {
                                        setScreen("quizquestion3");
                                        handlePrevious3QClick();
                                    }}
                                    className={classes.previousQuestionButton}>
                                    <svg width="20" height="14" viewBox="0 0 20 14" fill="none"><path d="M7 1 1 7l6 6M1 7h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" className={classes.svgstyles}></path></svg>
                                    {translationdata.question3Title}
                                </button>
                            </div>

                            <h2 className={classes.slideInRight}>{translationdata.question4Title}</h2>
                            {questionsfour.map((questionfour) => (
                                /* FIX 3: Added key mapping and htmlFor */
                                <div key={questionfour.id} className={`${classes.buttoncontainer} ${classes.slideInRight} `}>
                                    <input
                                        type="radio"
                                        name="choice"
                                        id={questionfour.id}
                                        value={questionfour.value}
                                        checked={answers[step]?.value === questionfour.value}
                                        className={classes.questionInput}
                                        onChange={() => handleOptionChange(questionfour)}
                                    />
                                    <label htmlFor={questionfour.id} className={classes.questionLabel}>{questionfour.option}</label>
                                </div>
                            ))}
                            <div className={`${classes.navigationButtonContainer} ${classes.slideInRight}`}>
                                <button onClick={() => {
                                    setScreen("quizquestion5");
                                    handleFourthQClick();
                                }} className={classes.buttonstyles}
                                    disabled={!answers[step]}>{translationdata.nextquestiontext}</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
    if (screen === "quizquestion5") {
        return (
            <div className={classes.outerContainer}>
                <section className={`${classes.fullquizContainer} `}>
                    <div className={classes.quizContainer}>
                        <div className={classes.questionsContainer}>
                            <SegmentedProgress totalSteps={totalSteps} currentStep={step} />
                            <div className={`${classes.previousQuestionButtonContainer} ${classes.slideInRight}`}>
                                <button
                                    onClick={() => {
                                        setScreen("quizquestion4");
                                        handlePrevious4QClick();
                                    }}
                                    className={classes.previousQuestionButton}>
                                    <svg width="20" height="14" viewBox="0 0 20 14" fill="none"><path d="M7 1 1 7l6 6M1 7h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" className={classes.svgstyles}></path></svg>
                                    {translationdata.question4Title}
                                </button>
                            </div>

                            <div className={`${classes.surroundingContainer} `}>
                                <h2 className={classes.slideInRight}>{translationdata.question5Title}</h2>
                                {questionsfive.map((questionfive) => (
                                    <div key={questionfive.id} className={`${classes.buttoncontainer} ${classes.slideInRight} `}>
                                        <input
                                            type="radio"
                                            name="choiceQ5"
                                            id={questionfive.id}
                                            value={questionfive.value}
                                            checked={answers[step]?.value === questionfive.value}
                                            className={classes.questionInput}
                                            onChange={() => handleOptionChange(questionfive)}
                                        />
                                        <label htmlFor={questionfive.id} className={classes.questionLabel}>{questionfive.option}</label>
                                    </div>
                                ))}
                                <div className={`${classes.navigationButtonContainer} ${classes.slideInRight}`}>
                                    <button onClick={() => {
                                        setScreen("loadingresults"); // Handled clean routing sequentially
                                        handleFifthQClick();
                                    }} className={classes.buttonstyles}
                                        disabled={!answers[step]}
                                        an-ca="option click" an-ac="help me choose tool" an-tr="add service-flagship pdp-option service selector-option_click2" an-la="help me choose:see my result">{translationdata.resultsbuttontext}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
    // if (screen === "quizquestion6") {
    //     return (
    //         <div className={classes.outerContainer}>
    //             <section className={`${classes.fullquizContainer} `}>
    //                 <div className={classes.quizContainer}>
    //                     <div className={classes.questionsContainer}>
    //                         <SegmentedProgress totalSteps={totalSteps} currentStep={step} />
    //                         <div className={classes.previousQuestionButtonContainer}>
    //                             <button
    //                                 onClick={() => {
    //                                     setScreen("quizquestion5");
    //                                     handlePrevious5QClick();
    //                                 }}
    //                                 className={classes.previousQuestionButton}>
    //                                 <svg width="20" height="14" viewBox="0 0 20 14" fill="none"><path d="M7 1 1 7l6 6M1 7h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" className={classes.svgstyles}></path></svg>
    //                                 {translationdata.question5Title}
    //                             </button>
    //                         </div>
    //                         <h2>Which planet is known as the "Red Planet"?</h2>
    //                         {questionssix.map((questionsix) => (
    //                             /* FIX 3: Added key mapping and htmlFor */
    //                             <div key={questionsix.id} className={classes.buttoncontainer}>
    //                                 <input
    //                                     type="radio"
    //                                     name="choice"
    //                                     id={questionsix.id}
    //                                     value={questionsix.value}
    //                                     checked={answers[step]?.value === questionsix.value}
    //                                     className={classes.questionInput}
    //                                     onChange={() => handleOptionChange(questionsix)}
    //                                 />
    //                                 <label htmlFor={questionsix.id} className={classes.questionLabel}>{questionsix.option}</label>
    //                             </div>
    //                         ))}
    //                         <div className={classes.navigationButtonContainer} >
    //                             <button onClick={() => {
    //                                 setScreen("loadingresults");
    //                                 handleSixthQClick();
    //                             }} className={classes.buttonstyles}
    //                                 disabled={!answers[step]}>{translationdata.resultsbuttontext}</button>
    //                         </div>
    //                     </div>
    //                 </div>
    //             </section>
    //         </div>
    //     )
    // }
    if (screen === "loadingresults") {
        return (
            <div className={classes.outerContainer}>
                <section className={`${classes.fullquizContainer} ${classes.sectionenter}`}>
                    <div className={classes.loadingcontainer}>
                        <h2>{translationdata.loadingTitle}</h2>
                        <div className={classes.loadingimage}>
                            <svg viewBox="0 0 155 144" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Galaxy foldables">
                                <path d="M114.598 0C119.232 0.0156014 122.984 3.76799 123 8.40999V86.5984C122.984 91.232 119.232 94.9844 114.59 95H74.4016C69.768 94.9844 66.0156 91.232 66 86.59V8.40157C66.0156 3.76799 69.768 0.0156014 74.4016 0H114.598ZM114.59 4.99997H74.4184C72.5331 5.00632 71.0063 6.53309 71 8.40999V86.5816C71.0063 88.4669 72.5331 89.9937 74.41 90H114.582C116.467 89.9937 117.994 88.4669 118 86.59V8.4184C117.994 6.53309 116.467 5.00632 114.59 4.99997ZM94.5 8.49999C95.8807 8.49999 97 9.61927 97 11C97 12.3807 95.8807 13.5 94.5 13.5C93.1193 13.5 92 12.3807 92 11C92 9.61927 93.1193 8.49999 94.5 8.49999Z" fill="#006BEA" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M74.4184 4.99997H114.59C116.467 5.00632 117.994 6.53309 118 8.4184V86.59C117.994 88.4669 116.467 89.9937 114.582 90H74.41C72.5331 89.9937 71.0063 88.4669 71 86.5816V8.40999C71.0063 6.53309 72.5331 5.00632 74.4184 4.99997ZM94.5 8.49999C95.8807 8.49999 97 9.61927 97 11C97 12.3807 95.8807 13.5 94.5 13.5C93.1193 13.5 92 12.3807 92 11C92 9.61927 93.1193 8.49999 94.5 8.49999Z" fill="white" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M18.5836 55C13.9275 54.9999 10.0849 58.8382 10.0804 63.4976L18.5836 55ZM15.0804 63.5024L15.0804 92.8719C15.0804 94.6152 14.7879 96.3411 14.2302 97.9779L5.19508 124.407C4.56531 126.213 5.52189 128.184 7.32585 128.807L7.33556 128.81C7.68861 128.934 8.0648 128.997 8.42417 128.997L69.7662 129C72.4936 129 74.9181 127.264 75.7925 124.677L84.7004 98.4758C85.5562 95.9543 86.0006 93.3185 86.0006 90.6709V63.4977C86.0023 61.6016 84.4003 59.9999 82.5038 60H18.5836C16.6882 60 15.0828 61.6022 15.0804 63.5024ZM18.5836 55H82.5034C87.1588 54.9998 91.0049 58.8384 91.0006 63.5023V90.6709C91.0006 93.8786 90.4622 97.0572 89.4346 100.084L80.5278 126.283C78.9645 130.901 74.6335 134 69.7661 134L8.42406 133.997C7.49502 133.997 6.56245 133.836 5.68833 133.531C1.274 132.003 -1.06327 127.183 0.471078 122.769L9.49822 96.3629C9.88206 95.2359 10.0804 94.056 10.0804 92.8719L10.0804 63.4976" fill="#006BEA" />
                                <path d="M22.0036 80C23.3843 80 24.5036 78.8807 24.5036 77.5C24.5036 76.1193 23.3843 75 22.0036 75C20.6229 75 19.5036 76.1193 19.5036 77.5C19.5036 78.8807 20.6229 80 22.0036 80Z" fill="#006BEA" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M15.0804 92.8719L15.0804 63.5024C15.0828 61.6022 16.6882 60 18.5836 60H82.5038C84.4003 59.9999 86.0023 61.6016 86.0006 63.4977V90.6709C86.0006 93.3185 85.5562 95.9543 84.7004 98.4758L75.7925 124.677C74.9181 127.264 72.4936 129 69.7662 129L8.42417 128.997C8.0648 128.997 7.68861 128.934 7.33556 128.81L7.32585 128.807C5.52189 128.184 4.56531 126.213 5.19508 124.407L14.2302 97.9779C14.7879 96.3411 15.0804 94.6152 15.0804 92.8719ZM22.0036 80C23.3843 80 24.5036 78.8807 24.5036 77.5C24.5036 76.1193 23.3843 75 22.0036 75C20.6229 75 19.5036 76.1193 19.5036 77.5C19.5036 78.8807 20.6229 80 22.0036 80Z" fill="white" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M113.2 60C111.231 60 109.63 61.6007 109.63 63.57V97.89C109.63 98.8756 109.461 99.8475 109.137 100.764L97.2059 134.226C97.0708 134.609 97 135.016 97 135.43C97 137.399 98.6007 139 100.57 139H130.07C132.865 139 135.36 137.243 136.294 134.613L148.144 101.394C148.82 99.479 149.17 97.4615 149.17 95.43V63.57C149.17 61.6007 147.569 60 145.6 60H113.2ZM104.63 63.57C104.63 58.8393 108.469 55 113.2 55H145.6C150.331 55 154.17 58.8393 154.17 63.57V95.43C154.17 98.0373 153.721 100.619 152.857 103.063L141.006 136.287C139.36 140.917 134.975 144 130.07 144H100.57C95.8393 144 92 140.161 92 135.43C92 134.444 92.1689 133.472 92.4932 132.556L104.424 99.0937C104.559 98.7108 104.63 98.3036 104.63 97.89V63.57Z" fill="#006BEA" />
                                <path d="M129.5 69C130.881 69 132 67.8807 132 66.5C132 65.1193 130.881 64 129.5 64C128.119 64 127 65.1193 127 66.5C127 67.8807 128.119 69 129.5 69Z" fill="#006BEA" />
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M109.63 63.57C109.63 61.6007 111.231 60 113.2 60H145.6C147.569 60 149.17 61.6007 149.17 63.57V95.43C149.17 97.4615 148.82 99.479 148.144 101.394L136.294 134.613C135.36 137.243 132.865 139 130.07 139H100.57C98.6007 139 97 137.399 97 135.43C97 135.016 97.0708 134.609 97.2059 134.226L109.137 100.764C109.461 99.8475 109.63 98.8756 109.63 97.89V63.57ZM129.5 69C130.881 69 132 67.8807 132 66.5C132 65.1193 130.881 64 129.5 64C128.119 64 127 65.1193 127 66.5C127 67.8807 128.119 69 129.5 69Z" fill="white" />
                            </svg>
                        </div>
                        <div className={classes.loadingspinner}>
                            <div className={classes.loadingring}></div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
    if (screen === "results") {
        return (
            <div className={classes.outerContainer}>
                <section className={`${classes.fullquizContainer}`}>
                    <div className={classes.resultsoutercontainer}>
                        <div className={`${classes.resultsContainer} `}>
                            <div className={classes.TabButtonContainer}>
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        role="tab"
                                        aria-selected={activeTab === tab.id}
                                        className={`tab-trigger ${activeTab === tab.id ? classes.tabactivebuttonStyle : classes.tabbuttonStyle}`}
                                        onClick={() => { setActiveTab(tab.id); }}
                                        an-ca="option click"
                                        an-ac="help me choose tool"
                                        an-tr="add service-flagship pdp-option service selector-option_click2"
                                        an-la={`help me choose:${tab.tracking}`}
                                    >
                                        {recommendedTab === tab.id && (
                                            <span className={classes.recommendedchoice}>
                                                {translationdata.bestmatch}
                                            </span>
                                        )}
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                            <div className={classes.tabContainer}>
                                {activeTab === 'Fold8Ultra' && (
                                    <ProductCards product='Galaxy Z Fold8 Ultra' />
                                )}
                                {activeTab === 'Fold8' && (
                                    <ProductCards product='Galaxy Z Fold8' />
                                )}
                                {activeTab === 'Flip8' && (
                                    <ProductCards product='Galaxy Z Flip8' />
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }
}

export default Quiz;
