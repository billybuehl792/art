import React, { useEffect, useRef, useState } from "react";
import {
  styled,
  useForkRef,
  circularProgressClasses,
  inputAdornmentClasses,
  inputBaseClasses,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
  type TextFieldProps,
  type IconButtonProps,
} from "@mui/material";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { ControlIcons } from "@/constants/icons";

export interface SearchFieldProps extends Omit<
  TextFieldProps,
  "value" | "onChange"
> {
  value?: string;
  loading?: boolean;
  debounce?: number;
  maxLength?: number;
  onChange?: (value: string) => void;
}

const StyledTextField = styled(TextField)(({ theme, value }) => {
  const width = { open: theme.spacing(24), closed: theme.spacing(5) };

  return {
    [`> .${inputBaseClasses.root}`]: {
      width: value ? width.open : width.closed,
      paddingLeft: 0,
      paddingRight: 0,
      borderRadius: 9999,
      cursor: "pointer",
      overflow: "hidden",
      transition: theme.transitions.create("width", {
        duration: theme.transitions.duration.shorter,
        easing: theme.transitions.easing.easeOut,
      }),
      [`> .${inputBaseClasses.input}`]: { "::placeholder": { opacity: 0 } },
      [`> .${inputAdornmentClasses.positionStart}`]: {
        margin: theme.spacing(0, 1.25),
      },
      [`> .${inputAdornmentClasses.positionEnd}`]: {
        margin: theme.spacing(0, 1.25),
        [`> .${circularProgressClasses.root}`]: {
          marginRight: theme.spacing(0.5),
        },
      },
    },

    [`> .${inputBaseClasses.focused}`]: {
      width: width.open,
      [`> .${inputBaseClasses.input}`]: { "::placeholder": { opacity: 0.5 } },
    },
    [`> .${inputBaseClasses.disabled}`]: {
      [`> .${inputAdornmentClasses.positionStart}`]: {
        color: theme.palette.text.disabled,
      },
    },
  };
});

const SearchField: React.FC<SearchFieldProps> = ({
  value: valueProp = "",
  inputRef,
  loading,
  disabled,
  debounce,
  maxLength = 25,
  onChange,
  onKeyDown,
  ...props
}) => {
  /** Values */

  const internalInputRef = useRef<HTMLInputElement>(null);
  const mergedInputRef = useForkRef(inputRef, internalInputRef);

  const [value, setValue] = useState(valueProp);
  const debouncedValue = useDebouncedValue(value, debounce);

  /** Callbacks */

  const handleOnChange: TextFieldProps["onChange"] = (event) => {
    setValue(event.target.value);
  };

  const handleOnKeyDown: TextFieldProps["onKeyDown"] = (event) => {
    onKeyDown?.(event);
    if (event.key === "Escape" && !event.defaultPrevented)
      internalInputRef.current?.blur();
  };

  const handleOnMouseDown: TextFieldProps["onMouseDown"] = (event) => {
    event.preventDefault();
    internalInputRef.current?.focus();
  };

  const handleOnClose: IconButtonProps["onClick"] = (event) => {
    event.preventDefault();
    internalInputRef.current?.blur();
    setValue("");
  };

  /** Effects */

  useEffect(() => {
    if (debouncedValue !== valueProp) onChange?.(debouncedValue);
  }, [debouncedValue, valueProp, onChange]);

  return (
    <StyledTextField
      value={value}
      inputRef={mergedInputRef}
      type="search"
      size="small"
      placeholder="Search..."
      disabled={disabled}
      onChange={handleOnChange}
      onMouseDown={handleOnMouseDown}
      onKeyDown={handleOnKeyDown}
      {...props}
      slotProps={{
        ...props?.slotProps,
        htmlInput: {
          "aria-label": "Search",
          maxLength,
          ...props?.slotProps?.htmlInput,
        },
        input: {
          ...props?.slotProps?.input,
          startAdornment: (
            <InputAdornment position="start" disablePointerEvents>
              <ControlIcons.Search fontSize="small" color="inherit" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {loading && <CircularProgress size={12} />}
              <IconButton
                size="small"
                edge="end"
                aria-label="Clear search"
                disabled={disabled}
                onClick={handleOnClose}
              >
                <ControlIcons.Close fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
};

export default SearchField;
