import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import {SnackbarProvider} from "notistack";
import {Web3ReactProvider} from "@web3-react/core";
import {index} from "./store";
import {Provider} from "react-redux";

import connectors from "./connectors/index";

const root = ReactDOM.createRoot(
    document.getElementById("root") as HTMLElement
);
root.render(
    <React.StrictMode>
        <Provider store={index}>
            <Web3ReactProvider connectors={connectors as any}>
                <SnackbarProvider anchorOrigin={{vertical: "top", horizontal: "right"}}>
                    <App/>
                </SnackbarProvider>
            </Web3ReactProvider>
        </Provider>
    </React.StrictMode>
);

