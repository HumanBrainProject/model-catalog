import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import FormControl from "@material-ui/core/FormControl";
import TextField from "@material-ui/core/TextField";
import Chip from "@material-ui/core/Chip";
import Autocomplete from "@material-ui/lab/Autocomplete";

import { formatLabel } from "./utils";

const useStyles = makeStyles((theme) => ({
    formControl: {
        margin: theme.spacing(1),
        minWidth: 700,
        maxWidth: 900,
    },
}));

export default function MultipleSelect(props) {
    const classes = useStyles();
    const fieldName = props.label.replace(" ", "_");

    const handleChange = (event, value) => {
        props.handleChange({ target: { name: fieldName, value } });
    };

    return (
        <div>
            <FormControl className={classes.formControl}>
                <Autocomplete
                    multiple
                    id={"select-" + props.label.replace(" ", "-")}
                    options={props.itemNames}
                    value={props.value}
                    onChange={handleChange}
                    disableCloseOnSelect
                    renderTags={(selected, getTagProps) =>
                        selected.map((option, index) => (
                            <Chip label={option} size="small" {...getTagProps({ index })} />
                        ))
                    }
                    renderInput={(params) => (
                        <TextField {...params} label={formatLabel(props.label)} />
                    )}
                />
            </FormControl>
        </div>
    );
}
