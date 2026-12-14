import React from "react";
import Button from "@material-ui/core/Button";
import Checkbox from "@material-ui/core/Checkbox";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import PublishIcon from "@material-ui/icons/Publish";
import { PUBLICATION_REQUEST_ADDRESS } from "./globals";
import Theme from "./theme";
import {
    buildPublicationRequest,
    catalogLink,
    mailtoUrl,
    versionsMissingInformation,
} from "./publicationRequest";

export default function RequestPublication(props) {
    // props: kind ("model" or "test"), data (the model or test), show (boolean)
    const [open, setOpen] = React.useState(false);
    const [codeAccessible, setCodeAccessible] = React.useState(false);
    const [openLicence, setOpenLicence] = React.useState(false);
    const [requestDoi, setRequestDoi] = React.useState(false);

    if (!props.show) {
        return "";
    }

    const label = props.kind === "model" ? "model" : "test";
    const incomplete = versionsMissingInformation(props.kind, props.data);
    const request = buildPublicationRequest(props.kind, props.data, {
        requestDoi: requestDoi,
        link: catalogLink(props.kind, props.data.id),
    });

    const handleClose = () => setOpen(false);

    return (
        <React.Fragment>
            <Tooltip
                placement="top"
                title={`Request publication of this ${label}`}
            >
                <IconButton
                    aria-label={`request publication of ${label}`}
                    onClick={() => setOpen(true)}
                    style={{
                        backgroundColor: Theme.buttonPrimary,
                        marginLeft: 10,
                    }}
                >
                    <PublishIcon />
                </IconButton>
            </Tooltip>
            <Dialog open={open} onClose={handleClose} maxWidth="sm">
                <DialogTitle>Request publication</DialogTitle>
                <DialogContent>
                    <Typography variant="body1" gutterBottom>
                        This {label} is currently private. To make it public,
                        send a request to the EBRAINS curation team, who will
                        check its metadata and code before publishing it. The
                        button below opens an e-mail to{" "}
                        {PUBLICATION_REQUEST_ADDRESS} in your mail program, with
                        the details of this {label} already filled in.
                    </Typography>
                    {incomplete.length > 0 && (
                        <Typography variant="body2" color="error" gutterBottom>
                            {incomplete.length === 1
                                ? "One version"
                                : `${incomplete.length} versions`}{" "}
                            of this {label}{" "}
                            {incomplete.length === 1 ? "has" : "have"} no
                            {props.kind === "model"
                                ? " code location or licence"
                                : " code repository"}
                            . Please add{" "}
                            {incomplete.length === 1 ? "it" : "them"} before
                            requesting publication.
                        </Typography>
                    )}
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={codeAccessible}
                                onChange={(e) =>
                                    setCodeAccessible(e.target.checked)
                                }
                                color="primary"
                            />
                        }
                        label="The code for each version is publicly accessible"
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={openLicence}
                                onChange={(e) =>
                                    setOpenLicence(e.target.checked)
                                }
                                color="primary"
                            />
                        }
                        label="The code is released under an open licence"
                    />
                    {props.kind === "model" && (
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={requestDoi}
                                    onChange={(e) =>
                                        setRequestDoi(e.target.checked)
                                    }
                                    color="primary"
                                />
                            }
                            label="I would like a DOI (digital object identifier) to be assigned (optional)"
                        />
                    )}
                    <Typography variant="body2" color="textSecondary">
                        If no e-mail opens, please write to{" "}
                        {PUBLICATION_REQUEST_ADDRESS} with the subject &ldquo;
                        {request.subject}&rdquo;, giving the ID {props.data.id}.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} color="default">
                        Cancel
                    </Button>
                    <Button
                        color="primary"
                        variant="contained"
                        disabled={!(codeAccessible && openLicence)}
                        href={mailtoUrl(request)}
                        onClick={handleClose}
                    >
                        Compose e-mail
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}
