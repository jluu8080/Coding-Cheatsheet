import '../src/css/styles.css';
import { entriesList, loadData } from './model/model';
import newSnippetView from './views/newSnippetView';
import tocView from './views/TOCView';

loadData();

// Injects the TOC
// document.querySelector(".tableOfContents_entryContainer").innerHTML = tocView(entriesList);

// //Injects the Entry Viewer
// document.querySelector("#viewer").innerHTML = newSnippetView();