import logo from './logo.svg';
import './App.css';
import React, { useState, useEffect, useRef } from 'react';
import SquareComp from "./SquareComp.js";
function App() {
  let [panm, setPlayerAName] = useState("playeraname");
  let [pbnm, setPlayerBName] = useState("playerbname");
  let [dtrws, setDotRows] = useState(7);
  let [dtcls, setDotCols] = useState(4);
  let [paturn, setIsPlayerATurn] = useState(true);
  let [loading, setIsLoading] = useState(true);
  let [paclr, setPlayerAColor] = useState("red");
  let [pbclr, setPlayerBColor] = useState("green");
  let [mxwdth, setNameMaxWidth] = useState(0);//px
  const sqrws = dtrws - 1;
  const sqcls = dtcls - 1;

  let panmref = useRef(null);
  let pbnmref = useRef(null);
  let [pawdth, setPlayerAWidth] = useState(-1);
  let [pbwdth, setPlayerBWidth] = useState(-1);
  
  useEffect(() => {
    console.log("panmref = ", panmref);
    console.log("panmref.current = ", panmref.current);
    console.log("panmref.current instanceof HTMLElement: " +
      (panmref.current instanceof HTMLElement));
    console.log("pbnmref = ", pbnmref);
    console.log("pbnmref.current = ", pbnmref.current);
    console.log("pbnmref.current instanceof HTMLElement: " +
      (pbnmref.current instanceof HTMLElement));

    let pnmawdth = -1;
    if (panmref.current instanceof HTMLElement)
    {
      const pacomputedstyle = window.getComputedStyle(panmref.current);
      pnmawdth = pacomputedstyle.width;
    }
    let pnmbwdth = -1;
    if (pbnmref.current instanceof HTMLElement)
    {
      const pbcomputedstyle = window.getComputedStyle(pbnmref.current);
      pnmbwdth = pbcomputedstyle.width;
    }
    let pnmawdthnum = Number(pnmawdth.substring(0, pnmawdth.length - 2));
    let pnmbwdthnum = Number(pnmbwdth.substring(0, pnmbwdth.length - 2));
    if (pnmawdthnum < 0 || pnmbwdthnum < 0);
    else
    {
      setNameMaxWidth(((pnmawdthnum < pnmbwdthnum) ? pnmbwdthnum: pnmawdthnum));
      setIsLoading(false);
    }
    setPlayerAWidth(pnmawdthnum);
    setPlayerBWidth(pnmbwdthnum);
  }, [panm, pbnm]);

  console.log("APP 14: dtrws = " + dtrws);
  console.log("APP 15: dtcls = " + dtcls);
  console.log("APP 16: sqrws = " + sqrws);
  console.log("APP 17: sqcls = " + sqcls);
  console.log("APP 18: pawdth = " + pawdth + "px");
  console.log("APP 19: pbwdth = " + pbwdth + "px");
  console.log("APP 20: mxwdth = " + mxwdth + "px");
  
  let myshwrws = [];
  for (let r = 0; r < 2*sqrws + 1; r++)
  {
    let myshwcls = [];
    for (let c = 0; c < dtcls; c++) myshwcls.push(false);
    myshwrws.push(myshwcls);
  }
  let [shwrcs, setShowRowCols] = useState(myshwrws);
  // for (let r = 0; r < 2*sqrws + 1; r++)
  // {
  //   console.log("APP 29: r = " + r);
  //   for (let c = 0; c < dtcls; c++)
  //   {
  //     console.log("APP 32: c = " + c);
  //     console.log("mshwrcs[r][c] = mshwrcs[" + r + "][" + c + "] = " + shwrcs[r][c]);
  //   }
  // }
  
  let temppsqrsrowsinit = [];
  for (let r = 0; r < sqrws; r++)
  {
    let psqrscolsinit = [];
    for (let c = 0; c < sqcls; c++) psqrscolsinit.push(0);
    temppsqrsrowsinit.push(psqrscolsinit);
  }
  let [playersquaresarr, setPlayerSquaresArr] = useState(temppsqrsrowsinit);
  let psqrcnts = [0, 0, 0];
  for (let r = 0; r < sqrws; r++)
  {
    for (let c = 0; c < sqcls; c++)
    {
      if (playersquaresarr[r][c] === 0) psqrcnts[0] = psqrcnts[0] + 1;
      else if (playersquaresarr[r][c] === 1) psqrcnts[1] = psqrcnts[1] + 1;
      else if (playersquaresarr[r][c] === 2) psqrcnts[2] = psqrcnts[2] + 1;
      else
      {
        throw new Error("illegal value found on the player squares array at r = " + r +
          " and c = " + c + ", and value: " + playersquaresarr[r][c] + "!");
      }
    }
  }
  const pasqrs = psqrcnts[1];
  const pbsqrs = psqrcnts[2];

  function resetClaimedSquares()
  {
    let mytemppsqrsrowsinit = [];
    for (let r = 0; r < sqrws; r++)
    {
      let psqrscolsinit = [];
      for (let c = 0; c < sqcls; c++) psqrscolsinit.push(0);
      mytemppsqrsrowsinit.push(psqrscolsinit);
    }
    setPlayerSquaresArr(mytemppsqrsrowsinit);
    let mytempshwrws = [];
    for (let r = 0; r < 2*sqrws + 1; r++)
    {
      let myshwcls = [];
      for (let c = 0; c < dtcls; c++) myshwcls.push(false);
      mytempshwrws.push(myshwcls);
    }
    setShowRowCols(mytempshwrws);
  }
  function fullReset()
  {
    if (panm === "playeraname");
    else setPlayerAName("playeraname");
    if (pbnm === "playerbname");
    else setPlayerBName("playerbname");
    if (dtrws === 7);
    else setDotRows(7);
    if (dtcls === 4);
    else setDotCols(4);
    if (paturn);
    else setIsPlayerATurn(true);
    if (paclr === "red");
    else setPlayerAColor("red");
    if (pbclr === "red");
    else setPlayerBColor("green");
    resetClaimedSquares();
  }

  function changeMyDotRowsOrCols(nval, userws)
  {
    let tmpmyshwrws = [];
    const cmax = (userws ? dtcls: nval);
    const rval = (userws ? nval: dtrws);
    let mytemppsqrsrowsinit = [];
    for (let r = 0; r < rval - 1; r++)
    {
      let psqrscolsinit = [];
      for (let c = 0; c < cmax - 1; c++) psqrscolsinit.push(0);
      mytemppsqrsrowsinit.push(psqrscolsinit);
    }
    
    const rmax = 2*(rval - 1) + 1;
    for (let r = 0; r < rmax; r++)
    {
      let myshwcls = [];
      for (let c = 0; c < cmax; c++) myshwcls.push(false);
      tmpmyshwrws.push(myshwcls);
    }
    //console.log("INSIDE CHANGE DOT ROWS OR COLS!");
    //console.log("cmax = " + cmax);
    //console.log("rmax (for show rows) = " + rmax);
    //console.log("userws = " + userws);
    setIsLoading(true);
    setPlayerSquaresArr(mytemppsqrsrowsinit);
    setShowRowCols(tmpmyshwrws);
    if (userws) setDotRows(nval);
    else setDotCols(nval);
  }
  function changeMyDotRows(nval) { return changeMyDotRowsOrCols(nval, true); }
  function changeMyDotCols(nval) { return changeMyDotRowsOrCols(nval, false); }

  function getSidesDataAroundPoint(nr, nc)
  {
    //00 01 02
    //10 pt 12
    //20 21 22
    //
    //when it is up or down, it is up or down by 2 rows (if the row is even)
    //when it is left or right, it is left or right by 1 cols (if the row is odd)
    const rmax = 2*(dtrws - 1) + 1;
    if (nr < 0 || nc < 0 || rmax - 1 < nr || dtcls - 1 < nc)
    {
      throw new Error("the new row (" + nr + ") or the new col (" + nc + ") or both values " +
        "were invalid! The row and cols cannot be negative! The rows must be less than " + rmax +
        " and the cols must be less than " + dtcls + ", but one or both of them was not!");
    }

    let mypts = [];
    if (nr % 2 === 0)
    {
      //row is even
      //up or down 2 rows, but col is the same
      //but on the right hand side we add 1 to the col and do plus or minus 1 on the row
      //6,1=nr,nc=our point
      //5,1 and 4,1 and 7,1 and 8,1
      //5,2 and 7,2
      //console.log("row is even!");
      //console.log("cpt = nr = " + nr + ", nc = " + nc);
      //console.log("dtcls = " + dtcls);
      for (let r = nr - 2; r < nr + 2 + 1; r++)
      {
        if (r < 0 || rmax - 1 < r);
        else if (r % 2 === 0 && nc + 1 === dtcls);
        else
        {
          let mpt = {"r": r, "c": nc, "istporlft": (r < nr),
            "swval": ((r === nr) ? true: shwrcs[r][nc])};
          //console.log("PTA: ADDED r = " + r + ", and c = nc = " + nc + "!");
          mypts.push(mpt);
        }
      }
      if (nr - 1 < 0 || rmax - 1 < nr - 1 || nc + 1 < 0 || dtcls - 1 < nc + 1);
      //else if ((nr - 1) % 2 === 0 && nc + 2 === dtcls);
      else
      {
        //console.log("PTB: ADDED r = nr - 1" + (nr-1) + ", and c = nc + 1 = " + (nc+1) + "!");
        mypts.push({"r": nr - 1, "c": nc + 1, "istporlft": true,
          "swval": shwrcs[nr - 1][nc + 1]});
      }
      if (nr + 1 < 0 || rmax - 1 < nr + 1 || nc + 1 < 0 || dtcls - 1 < nc + 1);
      //else if ((nr + 1) % 2 === 0 && nc + 2 === dtcls);
      else
      {
        //console.log("PTC: ADDED r = nr + 1" + (nr+1) + ", and c = nc + 1 = " + (nc+1) + "!");
        mypts.push({"r": nr + 1, "c": nc + 1, "istporlft": false,
          "swval": shwrcs[nr + 1][nc + 1]});
      }
    }
    else
    {
      //row is odd
      //left 1 col up and down 1 row
      //on our col up and down 1 row
      //and right 1 col on our row
      //5,1=nr,nc=our point
      //4,0 and 5,0 and 6,0
      //4,1 and 6,1 and 5,2
      //console.log("row is odd!");
      //console.log("cpt = nr = " + nr + ", nc = " + nc);
      //console.log("dtcls = " + dtcls);
      for (let r = nr - 1; r < nr + 2; r++)
      {
        //console.log("nc + 1 === dtcls: " + (nc + 1 === dtcls));
        //console.log("nc + 1 == dtcls: " + (nc + 1 == dtcls));
        //console.log("typeof dtcls = " + typeof dtcls);
        if (r < 0 || rmax - 1 < r);
        else if (r % 2 === 0 && nc + 1 === dtcls);
        else
        {
          let mpta = {"r": r, "c": nc, "istporlft": false,
            "swval": ((r === nr) ? true: shwrcs[r][nc])};
          //console.log("PTA: ADDED r = " + r + ", and c = nc = " + nc + "!");
          mypts.push(mpta);
        }
      }
      for (let r = nr - 1; r < nr + 2; r++)
      {
        if (r < 0 || rmax - 1 < r || nc - 1 < 0);
        else
        {
          let mptb = {"r": r, "c": nc - 1, "istporlft": true, "swval": shwrcs[r][nc - 1]};
          //console.log("PTB: ADDED r = " + r + ", and c = nc - 1 = " + (nc - 1) + "!");
          mypts.push(mptb);
        }
      }
      if (nc + 1 < 0 || dtcls - 1 < nc + 1);
      else if (nr % 2 === 0 && nc + 2 === dtcls);
      else
      {
        //console.log("PTC: ADDED r = nr" + nr + ", and c = nc + 1 = " + (nc + 1) + "!");
        mypts.push({"r": nr, "c": nc + 1, "istporlft": false, "swval": shwrcs[nr][nc + 1]});
      }
    }

    //error check points length here
    if (mypts.length === 4 || mypts.length === 7 || mypts.length < 1) return mypts;
    else
    {
      console.error("mypts = ", mypts);
      console.error("cpt = nr = " + nr + ", nc = " + nc);
      throw new Error("an invalid number of points was found!");
    }
  }

  function setMyShowRC(nr, nc, nval)
  {
    const rmax = 2*(dtrws - 1) + 1;
    if (nr < 0 || nc < 0 || rmax - 1 < nr || dtcls - 1 < nc)
    {
      throw new Error("the new row or the new col or both values were invalid! " + 
        "The row and cols cannot be negative! The rows must be less than " + rmax +
        " and the cols must be less than " + dtcls + ", but one or both of them was not!");
    }
    else
    {
      if (nval === true || nval === false);
      else throw new Error("nval must be a boolean value, but it was not!");
    }

    //will making the value at this one spot make a square
    //if it does the player still gets another turn now.
    //if not, then it does not and it will be the other player's turn.
    //that assumes that the nval is true.
    if (nval)
    {
      //nr, nc will be true
      //but what about those surrounding it.
      //nrncy rcy
      //rcy   rcy
      //
      //rcy nrncy rcy
      //rcy rcy   rcy
      //
      //rcy rcy   rcy
      //rcy nrncy rcy
      //
      //rcy   rcy
      //nrncy rcy
      //
      //rcy nrncy
      //rcy   rcy
      //
      //rcy   rcy
      //rcy nrncy
      //if nr = 0 cannot go up
      //if nc = 0 cannot go left
      //depends on what the maxes are
      //00 01 02
      //10 pt 12
      //20 21 22
      //
      //when it is up or down, it is up or down by 2 rows (if the row is even)
      //when it is left or right, it is left or right by 1 cols (if the row is odd)
      //
      //row is even
      //up or down 2 rows, but col is the same
      //but on the right hand side we add 1 to the col and do plus or minus 1 on the row
      //
      //row is odd
      //left 1 col up and down 1 row
      //on our col up and down 1 row
      //and right 1 col on our row
      let myptsdataarr = getSidesDataAroundPoint(nr, nc);
      console.log("myptsdataarr = ", myptsdataarr);
      
      //if all 3 are true for the top left (all for top left), then yes it makes a square
      //if all 4 are true for the other (all for other), then yes it makes a square
      //there may be less than 7 points, but at most 7.
      // -       - -
      //| |     | x |
      // x   OR  - -
      //| |
      // -
      let lfttrcnt = 0;
      let rttrcnt = 0;
      let mincol = -1;
      let maxcol = -1;
      let minrow = -1;
      let maxrow = -1;
      for (let n = 0; n < myptsdataarr.length; n++)
      {
        let mycpt = myptsdataarr[n];
        if (mycpt["swval"])//showvalue is true
        {
          if (mycpt["istporlft"]) lfttrcnt++;
          else rttrcnt++;
        }

        if (mincol < 0) mincol = mycpt["c"];
        else if (mycpt["c"] < mincol) mincol = mycpt["c"];
        if (maxcol < 0) maxcol = mycpt["c"];
        else if (maxcol < mycpt["c"]) maxcol = mycpt["c"];
        
        if (minrow < 0) minrow = mycpt["r"];
        else if (mycpt["r"] < minrow) minrow = mycpt["r"];
        if (maxrow < 0) maxrow = mycpt["r"];
        else if (maxrow < mycpt["r"]) maxrow = mycpt["r"];
      }//end of n for loop
      console.log("lfttrcnt = " + lfttrcnt);
      console.log("rttrcnt = " + rttrcnt);

      const issqr = ((lfttrcnt === 3 || rttrcnt === 4) &&
        (myptsdataarr.length === 7 || myptsdataarr.length === 4));
      //const issqr = (((lfttrcnt === 3 || rttrcnt === 4) && myptsdataarr.length === 7) ||
      //  ((lfttrcnt === 3 || rttrcnt === 4) && myptsdataarr.length === 4));
      console.log("issqr = " + issqr);

      if (issqr)
      {
        //we do not advance the turn
        //we do put the name of current player inside of the square...
        //we increment the square count for that player.
        //(well the counts can be computed from state if we get the adjacency matrix
        //which holds player claimed squares right)
        //if (paturn) setPlayerASquares(pasqrs + 1);
        //else setPlayerBSquares(pbsqrs + 1);
        console.log("minrow = " + minrow);
        console.log("maxrow = " + maxrow);
        console.log("mincol = " + mincol);
        console.log("maxcol = " + maxcol);

        //but the claimed squares needs to know what are in the new square...
        //if there are two squares made at the same time,
        //both are claimed by that player instantly.
        let ari = -1;//ari is value a row index
        let aci = -1;//aci is value a col index
        let bri = -1;//bri is value b row index
        let bci = -1;//bci is value b col index
        if (myptsdataarr.length === 4)
        {
          //count does not matter as only one square
          //but we want to know the square row and col
          //c on most of the points is the col index
          //now take min r and divide by 2.
          console.log("only one square and it is on a corner or border!");
          ari = minrow / 2;
          aci = mincol;
        }
        else if (myptsdataarr.length === 7)
        {
          //counts matter because it could be 1 or both
          //but we want to know the square row and col
          const useup = (nr % 2 === 0);
          console.log("we are working with 2 squares, but our player may only get one of them!");
          console.log("useup = " + useup);

          if (lfttrcnt === 3 && rttrcnt === 4)
          {
            //two squares either both top and bottom or both left and right squares
            //min r and max r can be used to determine the direction
            //or we can get the direction from the point itself.
            console.log("our player gets both squares!");

            if (useup)
            {
              //up down
              //cols will be the same rows will be different
              ari = minrow / 2;//nr
              bri = ari + 1;
              aci = mincol;
              bci = aci;
            }
            else
            {
              //left right
              //rows will be the same cols will be different
              ari = (nr + 1) / 2 - 1;
              bri = ari;
              aci = nc - 1;
              bci = nc;
            }
          }
          else if (lfttrcnt === 3)
          {
            //left square or top square
            ari = (useup ? (nr / 2) - 1: minrow / 2);
            aci = mincol;
            console.log("this is the left or top square!");
          }
          else if (rttrcnt === 4)
          {
            //right square or bottom square
            //col is either mincol or mincol + 1
            ari = (useup ? nr / 2: minrow / 2);
            aci = (useup ? mincol: mincol + 1);
            console.log("this is the right or bottom square!");
          }
          else
          {
            console.error("myptsdataarr = ", myptsdataarr);
            console.error("cpt = nr = " + nr + ", nc = " + nc);
            throw new Error("an invalid number of points was found! Also it said we had a " +
              "square, but seems to disagree now!");
          }
        }
        else
        {
          console.error("myptsdataarr = ", myptsdataarr);
          console.error("cpt = nr = " + nr + ", nc = " + nc);
          throw new Error("an invalid number of points was found!");
        }
        console.log("ari = " + ari);
        console.log("aci = " + aci);
        console.log("bri = " + bri);
        console.log("bci = " + bci);

        let mynwtemppsqrsrowsinit = playersquaresarr.map((rwslist, ri) => {
          return rwslist.map((item, ci) => {
            if ((ri === ari && ci === aci) || (ri === bri && ci === bci)) return (paturn ? 1: 2);
            else return item;
          });
        });
        // for (let r = 0; r < playersquaresarr.length; r++)
        // {
        //   for (let c = 0; c < playersquaresarr[0].length; c++)
        //   {
        //     console.log("mynwtemppsqrsrowsinit[" + r + "][" + c + "] = " +
        //         mynwtemppsqrsrowsinit[r][c]);
        //   }
        // }
        //throw new Error("NOT DONE YET 2-26-2026 3:49 AM MST!");
        setPlayerSquaresArr(mynwtemppsqrsrowsinit);
      }
      else setIsPlayerATurn(!paturn);
    }

    let tmpmyshwrws = [];
    for (let r = 0; r < rmax; r++)
    {
      let tmpmyshwcls = [];
      for (let c = 0; c < dtcls; c++) tmpmyshwcls.push(shwrcs[r][c]);
      tmpmyshwrws.push(tmpmyshwcls);
    }
    tmpmyshwrws[nr][nc] = nval;
    setShowRowCols(tmpmyshwrws);
  }

  function genGameBoard(mydtrws, mydtcls, mshwrcs)
  {
    //return (<div>
    //  <SquareComp isbtmrw={false} isdt={true} />
    //  <SquareComp isbtmrw={false} isdt={false} /><br />
    //  <SquareComp isbtmrw={true} isdt={true} />
    //  <SquareComp isbtmrw={true} isdt={false} />
    //</div>);

    const swrmax = 2 * (mydtrws - 1) + 1;
    console.log("APP 88 GAMEBOARD: swrmax = 2(mydtrws-1)+1 = " + swrmax);
    console.log("APP 89 GAMEBOARD: mydtrws = " + mydtrws);
    console.log("APP 90 GAMEBOARD: mydtcls = " + mydtcls);

    // for (let r = 0; r < swrmax; r++)
    // {
    //   console.log("APP 94 GAMEBOARD: r = " + r);
    //   for (let c = 0; c < mydtcls; c++)
    //   {
    //     console.log("APP 97 GAMEBOARD: c = " + c);
    //     console.log("mshwrcs[r][c] = mshwrcs[" + r + "][" + c + "] = " + mshwrcs[r][c]);
    //   }
    // }
    // console.log("");

    let mycomprws = [];
    for (let r = 0; r < mydtrws; r++)
    {
      let misbtmrw = !(r + 1 < mydtrws);
      let myclcmps = [];
      for (let c = 0; c < mydtcls; c++)
      {
        const msqrrw = (misbtmrw ? r - 1: r);
        const msqrcl = (c + 1 < mydtcls ? c: c - 1);
        const mypnm = ((playersquaresarr[msqrrw][msqrcl] === 0) ? null : (
          (playersquaresarr[msqrrw][msqrcl] === 1) ? panm: pbnm));
        const mypclr = ((playersquaresarr[msqrrw][msqrcl] === 0) ? null : (
          (playersquaresarr[msqrrw][msqrcl] === 1) ? paclr: pbclr));
        //console.log("msqrrw = " + msqrrw);
        //console.log("msqrcl = " + msqrcl);
        //console.log("mypnm = " + mypnm);
        //console.log("mypclr = " + mypclr);
        
        let endptstr = "" + r + "_" + c;
        let dtstr = "dot" + endptstr;
        let datastr = "data" + endptstr;
        let mysqrcntrprops = {"display": "inline-block"};
        if (mypclr === null || mypclr === undefined || mypclr.length < 1);
        else mysqrcntrprops["backgroundColor"] = mypclr;

        const finrinc = !misbtmrw;
        const finr = (misbtmrw ? 2*r: 2*r+1);
        if (c + 1 < mydtcls)
        {
          //swln on top is true, then all vertical lines are shown except for the last col
          //swln on bottom is true, then all horizontal lines are shown
          //console.log("THIS IS WAY BEFORE THE LAST COL!");
          //console.log("misbtmrw = " + misbtmrw);
          //console.log("r = " + r);
          //console.log("c = " + c);
          //console.log("2r=" + (2*r));
          //console.log("2r+1=" + (2*r+1));
          //console.log("panm = " + panm);
          //console.log("pbnm = " + pbnm);
          //console.log("paclr = " + paclr);
          //console.log("pbclr = " + pbclr);
          //if (misbtmrw);
          //else
          //{
          //  console.log("playersquaresarr[" + r + "][" + c + "] = " + playersquaresarr[r][c]);
          //}

          //console.log("finr = " + finr);
          //console.log("finrinc = " + finrinc);
          
          myclcmps.push(<div key={endptstr} id={endptstr} style={mysqrcntrprops}>
            <SquareComp key={dtstr} id={dtstr} isbtmrw={misbtmrw} stswrcfunc={setMyShowRC}
              isdt={true} rw={finr} cl={c} rinc={finrinc} swln={mshwrcs[finr][c]} />
            <SquareComp key={datastr} id={datastr} isbtmrw={misbtmrw} stswrcfunc={setMyShowRC}
              isdt={false} rw={2*r} cl={c} rinc={false} swln={mshwrcs[2*r][c]}
              pnm={mypnm} pnmwdth={mxwdth + "px"} pcolor={mypclr} /></div>);
        }
        else
        {
          //swln is true, then all vertical lines are shown on the last col only
          //console.log("THIS IS THE LAST COL!");
          //console.log("misbtmrw = " + misbtmrw);
          //console.log("r = " + r);
          //console.log("c = " + c);
          //console.log("2r=" + (2*r));
          //console.log("2r+1=" + (2*r+1));

          //console.log("finr = " + finr);
          //console.log("finrinc = " + finrinc);

          myclcmps.push(<div key={endptstr} id={endptstr} style={mysqrcntrprops}>
            <SquareComp key={dtstr} id={dtstr} isbtmrw={misbtmrw} stswrcfunc={setMyShowRC}
              isdt={true} rw={finr} cl={c} rinc={finrinc} swln={mshwrcs[finr][c]}
              pnm={mypnm} pnmwdth={mxwdth + "px"} pcolor={mypclr} /></div>);
        }
      }//end of c for loop
      myclcmps.push(<br />);
      mycomprws.push(myclcmps);
    }//end of r for loop
    return mycomprws;
  }

  function handleColorChangeForPlayer(usepa, nval)
  {
    const mfunc = (usepa ? setPlayerAColor: setPlayerBColor);
    let mval = null;
    if (usepa)
    {
      if (nval === pbclr) mval = ((nval === "yellow") ? "pink": "yellow");
      else mval = nval;
    }
    else
    {
      if (nval === paclr) mval = ((nval === "yellow") ? "pink": "yellow");
      else mval = nval;
    }
    return mfunc(mval);
  }
  function handleColorChangeForPlayerA(nval) { return handleColorChangeForPlayer(true, nval); }
  function handleColorChangeForPlayerB(nval) { return handleColorChangeForPlayer(false, nval); }
  
  //nums or data array
  function selectOptionsGenerator(idbasestr, defval, isclr, nums, func)
  {
    const myplrclrdisprops = {"display": "inline-block", "width": "20px", "height": "20px",
      };//"position": "relative", "top": "5px", "left": "5px"
    
    let myopts = nums.map((mval, mi) => {
      let mplyraclrdispobj = {...myplrclrdisprops};
      if (isclr) mplyraclrdispobj["backgroundColor"] = mval;
      return (<option id={idbasestr + "" + mval} key={idbasestr + "" + mval}
        value={"" + mval} style={isclr ? mplyraclrdispobj: {"display": "inline-block"}}>
          {isclr ? null: mval}</option>);
      });
    //if (defval is not on nums list), then add it as an option
    //if it is do nothing.
    let fndit = false;
    for (let n = 0; n < nums.length; n++)
    {
      //console.log("nums[" + n + "] = " + nums[n]);
      //console.log("defval = " + defval);
      if ("" + nums[n] === "" + defval)
      {
        fndit = true;
        break;
      }
    }
    //console.log("fndit = " + fndit);

    if (fndit);
    else
    {
      myopts.push(<option id={idbasestr + "" + defval}
        key={idbasestr + "" + defval} value={"" + defval}>{defval}</option>);
    }
    //if (isclr)
    //{
    //  return (<select key={idbasestr + "sel"} id={idbasestr + "sel"} multiple value={defval}
    //    onChange={func}>{myopts}</select>);
    //}
    //else
    //{
      return (<select key={idbasestr + "sel"} id={idbasestr + "sel"} value={defval}
        onChange={func}>{myopts}</select>);
    //}
  }
  //min and max nums are inclusive.
  function selectOptionsGeneratorMinMax(idbasestr, defval, minnum, maxnum, func)
  {
    let mynums = [];
    for (let n = minnum; n < maxnum + 1; n++) mynums.push(n);
    return selectOptionsGenerator(idbasestr, defval, false, mynums, func);
  }


  console.log("APP 611: pawdth = " + pawdth + "px");
  console.log("APP 612: pbwdth = " + pbwdth + "px");
  console.log("APP 613: mxwdth = " + mxwdth + "px");
  if (pawdth < 0 || pbwdth < 0)
  {
    if (loading);
    else setIsLoading(true);
  }
  else
  {
    if (mxwdth < 0)
    {
      setNameMaxWidth(pawdth < pbwdth ? pbwdth: pawdth);
      setIsLoading(true);
    }
    else
    {
      if (loading) setIsLoading(false);
    }
  }

  const myplrclrdisprops = {"display": "inline-block", "width": "20px", "height": "20px",
    "position": "relative", "top": "5px", "left": "5px"};
  let mplyraclrdispobj = {...myplrclrdisprops};
  mplyraclrdispobj["backgroundColor"] = paclr;
  let mplyrbclrdispobj = {...myplrclrdisprops};
  mplyrbclrdispobj["backgroundColor"] = pbclr;

  //color options: red, orange, yellow, green, blue, indigo, violet, black, white,
  //brown, teal, cyan, pink, or enter it.
  const mclropts = ["red", "orange", "yellow", "green", "blue", "indigo", "violet", "purple",
    "black", "white", "brown", "teal", "magenta", "cyan", "lime", "pink"];
  
  //<select value={dtrws} onChange={(event) => changeMyDotRows(event.target.value)}>
  //   <option value="1">1</option>
  //   <option value="2">2</option>
  //   <option value="3">3</option>
  //   <option value="3">3</option>
  //   <option value="4">4</option>
  //   <option value="5">5</option>
  //   <option value="6">6</option>
  //   <option value="7">7</option>
  //   <option value="8">8</option>
  //   <option value="9">9</option>
  //   <option value="10">10</option>
  //   <option value="11">11</option>
  // </select>

  return (<div style={{"backgroundColor": "yellow"}}><h1>Dot Squares Game</h1>
  <h2>Rules:</h2>
  <ul><li>Each player takes turns.</li>
  <li>A turn consists of selecting a side as the move.</li>
  <li>If the side completes a square, the player is allowed to select another side.</li>
  <li>If the side does not complete a square, then it is the next player's turn.</li>
  <li>The player with the most squares wins!</li></ul>
  
  <label id="playeranamelbl" name="playeraname" htmlFor="playeraname">Player A Name: </label>
  <input type="text" id="playeraname" name="playeraname" value={panm}
    onChange={(event) => setPlayerAName(event.target.value)} />
  <label id="playerbnamelbl" name="playerbname" htmlFor="playerbname"
    style={{"display": "inline-block", "marginLeft": "10px"}}>Player B Name: </label>
  <input type="text" id="playerbname" name="playerbname" value={pbnm}
    onChange={(event) => setPlayerBName(event.target.value)} />
  <br />
  
  <label ref={panmref} id="playeranamedivlbl" htmlFor="playeracolor"
    style={{"display": "inline-block"}}>{panm}</label>{": "}
  <input id="playeracolor" type="text" name="playeracolor"
    style={{"display": "inline-block"}} value={paclr}
    onChange={(event) => handleColorChangeForPlayerA(event.target.value)} />
  <div id="playeracolorcell" style={mplyraclrdispobj} />
  {selectOptionsGenerator("plyraclroptsonly", paclr, true, mclropts,
    (event) => handleColorChangeForPlayerA(event.target.value))}
  {selectOptionsGenerator("plyraclroptsnamesonly", paclr, false, mclropts,
    (event) => handleColorChangeForPlayerA(event.target.value))}
  
  <label ref={pbnmref} id="playerbnamedivlbl" htmlFor="playerbcolor"
    style={{"display": "inline-block", "marginLeft": "10px"}}>{pbnm}</label>{": "}
  <input type="text" name="playerbcolor" value={pbclr}
    onChange={(event) => handleColorChangeForPlayerB(event.target.value)} />
  <div id="playerbcolorcell" style={mplyrbclrdispobj} />
  {selectOptionsGenerator("plyrbclroptsonly", pbclr, true, mclropts,
    (event) => handleColorChangeForPlayerB(event.target.value))}
  {selectOptionsGenerator("plyrbclroptsnamesonly", pbclr, false, mclropts,
    (event) => handleColorChangeForPlayerB(event.target.value))}
  <br />
  <br />

  Number of Dot Rows:{selectOptionsGeneratorMinMax("dotrowsopts", dtrws, 1, 11,
    (event) => changeMyDotRows(Number(event.target.value)))}
  Number of Dot Cols:{selectOptionsGeneratorMinMax("dotcolsopts", dtcls, 1, 11,
    (event) => changeMyDotCols(Number(event.target.value)))}

  <div>Number of Square Rows: dot rows - 1 = {sqrws}<br />
  Number of Square Cols: dot cols - 1 = {sqcls}<br />
  <b>Total Number of Squares: (dot rows - 1)(dot cols - 1) = {sqrws*sqcls}</b><br />
  <br />
  Player {(paturn ? "A" : "B") + "'s Turn!"}<br />
  Player A Squares: {pasqrs}<br />
  Player B Squares: {pbsqrs}<br />
  <b>Unclaimed Squares: Total Number of Squares - Player A Squares - Player B Squares:<br />
  (dot rows - 1)(dot cols - 1) - {pasqrs} - {pbsqrs} = {sqrws*sqcls - pasqrs - pbsqrs}</b><br />
  </div>
  
  {(loading ? <div>Loading...</div>:
    <><h3>Game Board:<button onClick={fullReset}>Restore Defaults</button>
    <button onClick={resetClaimedSquares}>Reset Board Only</button></h3>
    {genGameBoard(dtrws, dtcls, shwrcs)}
    <br /></>)}
  </div>);
}

export default App;
