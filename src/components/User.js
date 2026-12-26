import SecurityIcon from "@mui/icons-material/Security";
import { useTheme } from "@mui/material/styles";
import makeStyles from "@mui/styles/makeStyles";

import useFirebaseRef from "../hooks/useFirebaseRef";
import useStats from "../hooks/useStats";
import { colors } from "../util";

const useStyles = makeStyles(() => ({
  inlineIcon: {
    fontSize: "inherit",
    display: "inline",
    position: "relative",
    left: "-0.1em",
    top: "0.15em",
    color: "inherit",
  },
  rating: {
    display: "inline-block",
    width: "3em",
    marginRight: "0.5em",
    borderRadius: "5px",
    color: "white",
    backgroundColor: "dodgerblue",
    fontSize: "1em",
    textAlign: "center",
  },
}));

function User({
  id,
  style,
  component,
  render,
  showIcon,
  showRating,
  ...other
}) {
  const theme = useTheme();
  const classes = useStyles();

  const [user, loading] = useFirebaseRef(`users/${id}`);
  const [stats, loadingStats] = useStats(showRating ? id : null);

  if (loading) {
    return null;
  }

  const Component = component || "span";
  const userEl = (
    <Component
      style={{
        color: Object.hasOwn(colors, user.color)
          ? colors[user.color][theme.palette.mode === "dark" ? 100 : 900]
          : "inherit",
        fontWeight: 500,
        ...style,
      }}
      {...other}
    >
      {showRating && (
        <span className={classes.rating}>
          {loadingStats ? "⋯" : Math.round(stats[showRating].rating)}
        </span>
      )}
      {showIcon && user.admin && (
        <SecurityIcon className={classes.inlineIcon} />
      )}
      <span>{user.name}</span>
    </Component>
  );
  return render ? render(user, userEl) : userEl;
}

export default User;
