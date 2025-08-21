import {colors, keyframes, Skeleton, styled} from "@mui/material"
import {Link as LinkComponent} from "react-router-dom"

export const VisuallyHiddenInput = styled("input")({
    border: 0,
    clip: "rect(0 0 0 0 )",
    height: 1,
    margin: -1,
    overflow: "hidden",
    padding: 0,
    position: "absolute",
    whiteSpace: "nowrap",
    width: 1,
});



export const Link = styled(LinkComponent)`
    
    text-decoration: none;
    color: black;
    padding: 1rem;
    &:hover {
        background-color: #3B3E50;
    }
`;



export const InputBox = styled("input")`

     width: 100%;
     height: 100%;
     border: none;
     outline: none;
     padding: 1.5rem 3rem;
     border-radius: 1.5rem;

`;



export const SearchField = styled("input")`
    padding: 1rem 2rem;
    width: 20vmax;
    border: none;
    outline: none;
    border-radius: 1.5rem;
    background-color: #2a2d3e;
    border-color: #3a3f5c;
    color: #ffffff;
    placeholder-color: #9ca3af;
    font-size: 1.1rem;
`

export const CurevButton = styled("button")`
    border-radius: 1.5rem;
    padding: 1rem 2rem;
    border: none;
    outline: none;
    cursor: pointer;
    background-color:rgb(49, 52, 70)  ;
    color: #ffffff;
    fonte-size: 1.1rem;
    &:hover {
        background-color: #222847; 
    };
`


 const bounceAnimation = keyframes`
   0% { transform: scale(1); }
   50% { transform: scale(1.5); }
   100% { transform: scale(1); }
 `

 export const BouncingSkeleton = styled(Skeleton)(()=>({ 
      animation: `${bounceAnimation} iis infinite`,
 }))
