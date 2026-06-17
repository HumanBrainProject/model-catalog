import React from "react";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import DialogContent from "@material-ui/core/DialogContent";
import DialogActions from "@material-ui/core/DialogActions";
import Typography from "@material-ui/core/Typography";
import Button from "@material-ui/core/Button";
import ContextMain from "./ContextMain";


export default function SessionExpiredDialog(props) {
    const context = React.useContext(ContextMain);
    const [auth] = context.auth;

    return (
        <Dialog
            open={props.open}
            aria-labelledby="session-expired-dialog-title"
            maxWidth="sm"
        >
            <DialogTitle id="session-expired-dialog-title">Session expired</DialogTitle>
            <DialogContent>
                <Typography variant="body1">
                    Your session has expired. Please log in to continue.
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button
                    color="primary"
                    variant="contained"
                    disableElevation
                    onClick={() => auth.login({
                        scope: 'team email profile collab.drive',
                        redirectUri: window.location.href,
                    })}
                >
                    Log In
                </Button>
            </DialogActions>
        </Dialog>
    );
}
