import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import { Button } from "@mui/material";
import AppErrorState from "@/components/feedback/AppErrorState";
import Link from "next/link";

export default function NotFound() {
  return (
    <AppErrorState
      icon={<SearchOffRoundedIcon color="warning" sx={{ fontSize: 40 }} />}
      title="Page not found"
      description="The page you are looking for does not exist or may have been moved."
      detail="Error 404"
      detailSeverity="warning"
      actions={
        <>
          <Link href="/" style={{ textDecoration: "none", width: "100%" }}>
            <Button fullWidth variant="contained" startIcon={<HomeRoundedIcon />}>
              Go to home
            </Button>
          </Link>
          <Link href="/login" style={{ textDecoration: "none", width: "100%" }}>
            <Button fullWidth variant="outlined" startIcon={<LoginRoundedIcon />}>
              Go to login
            </Button>
          </Link>
        </>
      }
    />
  );
}
