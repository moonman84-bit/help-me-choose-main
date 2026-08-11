import React from 'react';
import { useState, useEffect, useRef } from "react";
import { useStyles } from '../styles/productcardstyles.ts';
import DeviceData from '../data/device-data-uk.json';
import ImageGallery from 'react-image-gallery';
import '../css/image_slider.css';
import 'react-image-gallery/styles/image-gallery.css';
import '../css/slider.css';

import B8CameraIcon from './SVGs/B8CameraIcon'
import Q8CameraIcon from './SVGs/Q8CameraIcon';
import BatteryIcon from './SVGs/BatteryIcon';
import B8Design from './SVGs/B8Design';
import Q8Design from './SVGs/Q8Design';
import Processor from './SVGs/Processor';
import Durability from './SVGs/Durability';
import H8CameraIcon from './SVGs/H8CameraIcon.jsx'


const ProductCards = ({ children, sku, countryCode, product }) => {
    //const [data, setData] = useState(null); // store API response
    let [productName, setProductName] = useState(product); // store product name
    const [deviceData, setDeviceData] = useState(DeviceData); // store local device data
    const [colors, setColors] = useState([]); // store color chip options
    const [modelList, setModelList] = useState([]); // store model list
    const [storage, setStorage] = useState([]); // store memory options
    const [error, setError] = useState(null); // track errors
    const [selectedColor, setSelectedColor] = useState(null); // track clicked color
    const [selectedMemory, setSelectedMemory] = useState(null); // track clicked memory
    const [images, setImages] = useState([]); // dynamic gallery images
    const imageRef = useRef(null);
    const priceRef = useRef(null);
    const colornnameRef = useRef(null);
    const classes = useStyles()

    // useEffect(() => {
    //     console.log('Device Data:', deviceData); // ✅ log device data for debugging
    //     console.log('Received product name:', product);
    //     // ✅ only run if sku is provided
    //     console.log("Fetching data for SKU:", sku);
    //     if (!sku) return;


    //     let isMounted = true; // prevent setting state after unmount

    //     const fetchData = async () => {
    //         try {
    //             const response = await fetch(
    //                 `https://searchapi.samsung.com/v6/front/b2c/product/card/detail/newhybris?siteCode=${countryCode || "fr"}&modelList=${sku}&saleSkuYN=N&onlyRequestSkuYN=N&keySummaryYN=N&specYN=N&commonCodeYN=N`
    //             );

    //             if (!response.ok) {
    //                 throw new Error("Network response was not ok");
    //             }

    //             const json = await response.json();

    //             if (isMounted) {
    //                 setData(json.response.resultData); // ✅ store response in state only if mounted
    //                 console.log("API data for", sku, json.response.resultData);
    //                 //setColors(json?.response.resultData.productList[0].chipOptions[0]);
    //                 //setColors(json.response.resultData.productList[0].modelList[0].chipOptions[0].optionList);
    //                 setColors(json.response.resultData.productList[0].chipOptions[0].optionList);
    //                 const colorList = json.response.resultData.productList[0].chipOptions[0].optionList;
    //                 // ✅ Auto-select first color
    //                 if (colorList.length > 0) {
    //                     console.log('test', colorList);
    //                     setSelectedColor(colorList[0].optionLocalName);
    //                 }
    //                 console.log("Colors for", sku, json.response.resultData.productList[0].chipOptions[0].optionList);
    //                 setStorage(json.response.resultData.productList[0].chipOptions[1].optionList);
    //                 const memoryList = json.response.resultData.productList[0].chipOptions[1].optionList;
    //                 // ✅ Auto-select first memory option
    //                 if (memoryList.length > 0) {
    //                     console.log('test', memoryList);
    //                     setSelectedMemory(memoryList[0].optionLocalName);
    //                 }
    //                 console.log("Memory options for", sku, json.response.resultData.productList[0].chipOptions[1].optionList);
    //                 setModelList(json.response.resultData.productList[0].modelList);
    //                 console.log("Model list for", sku, json.response.resultData.productList[0].modelList);

    //             }
    //         } catch (err) {
    //             if (isMounted) setError(err.message);
    //         }
    //     };

    //     fetchData();

    //     return () => {
    //         isMounted = false; // cleanup to prevent memory leak
    //     };
    // }, [sku, countryCode]); // ✅ only re-run if sku or countryCode changes

    // ✅ Log when data updates (optional)
    // useEffect(() => {
    //     if (data) {
    //         console.log("Updated state data:", data);

    //     }
    //     if (colors) {
    //         console.log("Colors:", colors);
    //     }
    //     if (storage) {
    //         console.log("Storage options:", storage);
    //     }
    // }, [data]);

    // if (error) {
    //     console.error("Fetch error for", sku, ":", error);

    // }
    //console.log("Product Name:", productName);


    const filterData = deviceData[productName];



    const matchingKeyName = Object.keys(deviceData).find(key => key === productName);
    //console.log("Key Names:", matchingKeyName);

    const fullcolourlist = filterData?.colors || [];


    const fullmemorylist = filterData?.storage || [];


    const keyfeatures = filterData?.keyfeatures[0] || [];


    const whydetails = filterData?.why[0] || [];
    //console.log('Why',whydetails);

    const whyreasons = whydetails?.reasons[0] || [];
    const pricing = filterData?.price[0]?.pricetext;

    //console.log("Price",filterData?.price[0].pricetext);

    useEffect(() => {
        if (fullcolourlist.length > 0) {

            const defaultColor = fullcolourlist[0];
            console.log(defaultColor)
            setSelectedColor(defaultColor.name);

            setImages([
                {
                    original: defaultColor.thumb,
                    thumbnail: defaultColor.thumb,
                },
                {
                    original: defaultColor.image2,
                    thumbnail: defaultColor.image2,
                },
                {
                    original: defaultColor.image3,
                    thumbnail: defaultColor.image3,
                },
                {
                    original: defaultColor.image4,
                    thumbnail: defaultColor.image4,
                },
                {
                    original: defaultColor.image5,
                    thumbnail: defaultColor.image5,
                },
                {
                    original: defaultColor.image6,
                    thumbnail: defaultColor.image6,
                },
                {
                    original: defaultColor.image7,
                    thumbnail: defaultColor.image7,
                },
                {
                    original: defaultColor.image8,
                    thumbnail: defaultColor.image8,
                }
            ]);
            if (colornnameRef.current) {
                colornnameRef.current.textContent = "Colour: " + defaultColor.name;
            }
        }
        if (fullmemorylist.length > 0) {
            const defaultMemory = fullmemorylist[0];
            setSelectedMemory(defaultMemory.optionLocalName);
        }

    }, [productName, fullcolourlist, fullmemorylist]);

    const handleColorChange = (value, colorname) => {
        //console.log("Selected color:", value);
        setSelectedColor(colorname);
        const matchedURL = fullcolourlist.find(color => color.hex === value)?.thumb;

        if (matchedURL) {
            setImages([
                {
                    original: matchedURL,
                    thumbnail: matchedURL,
                },
            ]);
        }

        //console.log("Matched URL:", matchedURL);
        //console.log("Color Name:", colorname);
        if (colornnameRef.current) {
            colornnameRef.current.textContent = "Colour: " + colorname;
        }
    };

    const handleMemoryChange = (value) => {
        //console.log("Selected memory:", value);
        setSelectedMemory(value);

    };




    return (
        <div className={classes.productCardsContainer}>
            <div className={`${classes.productImageContainer} ${classes.sectionenter}`}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <ImageGallery
                        items={images.length > 0 ? images : [
                            {
                                original: 'https://images.samsung.com/is/image/samsung/assets/ie/f2607/buying-guides/help-me-choose/Q8_1_MainImage.jpg',
                                thumbnail: 'https://images.samsung.com/is/image/samsung/assets/ie/f2607/buying-guides/help-me-choose/Q8_1_MainImage.jpg',
                            },
                        ]}
                        showPlayButton={false}
                        showFullscreenButton={false}
                        thumbnailPosition="bottom"
                        showBullets={true}
                        infinite={false}
                        showNav={true}
                        lazyLoad={true}
                        renderLeftNav={(onClick, disabled) => (
                            <button className="custom-left-arrow" onClick={onClick} disabled={disabled}>
                                <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M8 1 1 8l7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                            </button>
                        )}
                        renderRightNav={(onClick, disabled) => (
                            <button className="custom-right-arrow" onClick={onClick} disabled={disabled}>
                                <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M2 1l7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                            </button>
                        )}
                    />
                </div>
            </div>
            <div className={classes.productInformationContainer}>
                <h2 className={`${classes.productTitle} ${classes.sectionenter}`}>{matchingKeyName}</h2>
                <p className={`${classes.productPriceSubheading} ${classes.sectionenter}`}>{pricing}</p>
                <div className={`${classes.productDescriptionBox} ${classes.sectionenter}`}>
                    <h3 className={classes.productDescriptionText}>{whydetails?.titletext}</h3>
                    <p className={classes.productDescriptionSubText}>{whydetails?.introtext}</p>
                    <ul className={classes.productDescriptionList}>
                        {Object.values(whyreasons).map((value, index) => (
                            <li key={index}>
                                {value}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={`${classes.featuresContainer} ${classes.sectionenter}`}>
                    <h3>{keyfeatures?.title}</h3>
                    <ul className={classes.featureList}>

                        {productName === 'Galaxy Z Fold8 Ultra' && (
                            <>
                                <li>
                                    <Q8Design />
                                    <span className={classes.featureText}>{keyfeatures?.design}</span>
                                </li>
                                <li>
                                    <BatteryIcon />
                                    <span className={classes.featureText}>{keyfeatures?.battery}</span>
                                </li>
                                <li>
                                    <Q8CameraIcon />
                                    <span className={classes.featureText}>{keyfeatures?.camera}</span>
                                </li>
                                <li>
                                    <Processor />
                                    <span className={classes.featureText}>{keyfeatures?.processor}</span>
                                </li>
                            </>
                        )}
                        {productName === 'Galaxy Z Fold8' && (
                            <>
                                <li>
                                    <Q8Design />
                                    <span className={classes.featureText}>{keyfeatures?.design}</span>
                                </li>
                                <li>
                                    <BatteryIcon />
                                    <span className={classes.featureText}>{keyfeatures?.battery}</span>
                                </li>
                                <li>
                                    <Durability />
                                    <span className={classes.featureText}>{keyfeatures?.durability}</span>
                                </li>
                                <li>

                                    <H8CameraIcon />
                                    <span className={classes.featureText}>{keyfeatures?.camera}</span>
                                </li>
                            </>
                        )}
                        {productName === 'Galaxy Z Flip8' && (
                            <>
                                <li>
                                    <B8Design />
                                    <span className={classes.featureText}>{keyfeatures?.design}</span>
                                </li>
                                <li>
                                    <BatteryIcon />
                                    <span className={classes.featureText}>{keyfeatures?.battery}</span>
                                </li>
                                <li>

                                    <Processor />
                                    <span className={classes.featureText}>{keyfeatures?.processor}</span>
                                </li>
                                <li>
                                    <Durability />
                                    <span className={classes.featureText}>{keyfeatures?.durability}</span>
                                </li>
                            </>
                        )}
                        <span className={classes.featureText}></span>

                    </ul>

                </div>
                {/* <div className={classes.productCard_Color_Wrapper}>
                    <p className={classes.productColorTitle}>Choose your colour</p>
                    <span className={classes.selectedColorName} ref={colornnameRef}>
                        Colour: {fullcolourlist?.[0]?.name}
                    </span>
                    <span className={classes.selectedColorName}></span>
                    <ul className={classes.productColors}>
                        {fullcolourlist.map((color, index) => (
                            <li key={index}>
                                <button className={`${classes.productColor} ${selectedColor === color?.name ? "selected" : ""
                                    }`} aria-label={color?.name} title={color?.name} type="button" onClick={() => handleColorChange(color.hex, color.name)}
                                >
                                    <span
                                        style={{
                                            backgroundColor: color?.hex || "#ccc", // ✅ fallback if undefined
                                        }}
                                    ></span>

                                </button>
                            </li>
                        ))}
                    </ul>

                </div> */}
                {/* <div className={classes.productMemoryContainer}>
                    <p className={classes.productMemoryTitle}>Choose your memory</p>
                    <ul className={classes.productSizes}>
                        {fullmemorylist.map((memory, index) => (
                            <li key={index}>
                                <button className={`${classes.productSize} ${selectedMemory === memory.optionLocalName ? "memoryselected" : ""
                                    }`} onClick={() => handleMemoryChange(memory.optionLocalName)}>{memory?.optionLocalName}</button>
                            </li>
                        ))}
                    </ul>
                </div> */}
                <div className={classes.buybuttonsContainer}>
                    <div className={classes.buynowButtonContainer}>
                        <a href={filterData?.productLink?.[0]?.buyLink} target="_blank" rel="noopener noreferrer" className={classes.buynowButton}an-ca="ecommerce" an-ac="help me choose tool" an-tr="cross navigation-flagship pdp-cta to cart-ecommerce2" an-la="help me choose:buy now">
                            {filterData?.productLinkText?.[0]?.buynowText}
                        </a>
                    </div>
                    <div className={classes.learnMoreButtonContainer}>
                        <a href={filterData?.productLink?.[0]?.learnLink} target="_blank" rel="noopener noreferrer" className={classes.learnMoreButton} an-ca="content click" an-ac="help me choose tool" an-tr="add service-flagship pdp-cta service selector-option_click2" an-la="help me choose:learn more">
                            {filterData?.productLinkText?.[0]?.learnLink}
                        </a>
                    </div>
                </div>
            </div>
        </div>

    )

}

export default ProductCards; 