import { Route, Routes as Switch, Navigate } from "react-router-dom";
import { LandingPage } from "../pages/landing-page/landing-page";
import { useUser } from "../authentication/use-auth";
import { PageWrapper } from "../components/page-wrapper/page-wrapper";
import { routes } from ".";
import { TransactionListing } from "../pages/transaction-page/transaction-page";
import { TransactionUpdate } from "../pages/transaction-page/transaction-update";
import { BudgetListing } from "../pages/budget-page/budget-page";
import { BudgetUpdate } from "../pages/budget-page/budget-update";
import { BudgetCreate } from "../pages/budget-page/budget-create";
import { TransactionCreate } from "../pages/transaction-page/transaction-create";
import { CalendarListing } from "../pages/calendar-page/calendar-page";
import { DemoSettingsPage } from "../pages/DemoSettingsPage";

export const Routes = () => {
  const user = useUser();
  return (
    <>
      <PageWrapper user={user}>
        <Switch>
          <Route path={routes.home} element={<LandingPage />} />
          <Route path={routes.transactionListing} element={<TransactionListing />} />
          <Route path={routes.transactionUpdate} element={<TransactionUpdate />} />
          <Route path={routes.transactionCreate} element={<TransactionCreate />} />
          <Route path={routes.budgetListing} element={<BudgetListing />} />
          <Route path={routes.budgetUpdate} element={<BudgetUpdate />} />
          <Route path={routes.budgetCreate} element={<BudgetCreate />} />
          <Route path={routes.calendarListing} element={<CalendarListing />} />
          <Route path={routes.demoSettings} element={<DemoSettingsPage />} />
          <Route path={routes.root} element={<Navigate to={routes.home} />} />
        </Switch>
      </PageWrapper>
    </>
  );
};
