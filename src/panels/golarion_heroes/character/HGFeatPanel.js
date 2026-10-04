import React from 'react';

import AccordionList from '../../common/components/AccordionList.js';
import HGFeats from './HGFeats.js';

const HGFeatPanel = ({ featlist }) => {

    const hasFeats = featlist && featlist[0] != "";

    const sections = hasFeats
        ? [{ id: "feats", title: 'Черты', content: <HGFeats featlist={featlist} /> }]
        : [];

    return (
        <>
            <AccordionList sections={sections} />
        </>);

};

export default HGFeatPanel;
