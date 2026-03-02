import React, { useState } from 'react';
function SquareComp({isbtmrw, isdt, rinc, swln, rw, cl, stswrcfunc,
    pnmwdth="30px", pnm=null, pcolor=null})
{
    //console.log("SC 4: isbtmrw = " + isbtmrw);
    //console.log("SC 5: isdt = " + isdt);
    //console.log("SC 6: rinc = " + rinc);
    //console.log("SC 7: swln = " + swln);
    //console.log("SC 8: rw = " + rw);
    //console.log("SC 9: cl = " + cl);
    //console.log("SC 10: pnmwdth = " + pnmwdth);

    function varmustbebool(val, varnm)
    {
        if (varnm === undefined || varnm === null || varnm.length < 1)
        {
            return varmustbebool(val, "varname");
        }
        if (val === true || val === false) return true;
        else throw new Error("" + varnm + " must be boolean, but it was not!");
    }
    varmustbebool(isbtmrw, "isbtmrw");//is bottom row
    varmustbebool(isdt, "isdt");//is dot
    varmustbebool(rinc, "rinc");//is the r incremented or the col incremented
    varmustbebool(swln, "swln");//show line

    function handleClick(event)
    {
        //take the rw and the cl and then if showing do nothing
        //if not showing, tell it to show and call it with the row and the col
        console.log("SC 31: INSIDE OF MY HANDLE CLICK FUNCTION!");
        console.log("SC 32: swln = " + swln);
        console.log("SC 33: rw = " + rw);
        console.log("SC 34: cl = " + cl);
        if (swln);
        else stswrcfunc(rw, cl, true);
    }

    const dtclr = "black";
    const lineclr = (swln ? "black": "white");
    if (isbtmrw)
    {
        //bottom row only has a dot only
        //or bottom row only has the bottom side only
        if (isdt)
        {
            return (<div id={"dotonly" + rw + "_" + cl} style={{"display": "inline-block",
                "backgroundColor": dtclr, "width": "20px", "height": "20px",
                "borderRadius": "50%"}} />);//dot only
        }
        else
        {
            return (<div id={"dataonly" + rw + "_" + cl} style={{"display": "inline-block",
                "minWidth": "30px", "width": pnmwdth, "borderTop": "10px solid " + lineclr}}
                onClick={handleClick} />);//line only
        }
    }
    else
    {
        if (isdt)
        {
            //dot and then the line below it
            return (<div id={"dotandline" + rw + "_" + cl} style={{"display": "inline-block"}}>
                <div style={{"backgroundColor": dtclr, "width": "20px", "height": "20px",
                    "borderRadius": "50%"}} />
                
                <div style={{"height": "20px", "marginLeft": "5px",
                    "borderLeft": "10px solid " + lineclr}} onClick={handleClick} /></div>);
        }
        else
        {
            //line and then the name below it
            //console.log("RIGHT BEFORE LINE AND NAME BELOW IT:");
            //console.log("pnmwdth = " + pnmwdth);
            //console.log("pcolor = " + pcolor);
            let mysobj = {"display": "inline-block"};
            if (pcolor === null || pcolor === undefined || pcolor.length < 1);
            else mysobj["backgroundColor"] = pcolor;
            return (<div id={"lineanddata" + rw + "_" + cl} style={mysobj}>
                <div style={{"display": "flex", "verticalAlign": "start", "width": "100%",
                "borderTop": "10px solid " + lineclr}} onClick={handleClick} />
                
                <div style={{"minWidth": "30px", "minHeight": "20px", "width": pnmwdth}}>
                    {pnm}</div></div>);
        }
    }
}

export default SquareComp;
