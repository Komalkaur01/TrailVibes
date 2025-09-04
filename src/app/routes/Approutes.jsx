import React, { Fragment, Suspense } from "react";
import { ScreenLoader } from "../../components/ScreenLoader";

import { Route, Routes } from "react-router-dom";
import { AUTH_ROUTES, PROTECTED_ROUTES, PUBLIC_ROUTES } from "./index";
import {
  Authroutescheck,
  Protectedroutescheck,
  Publicroutescheck,
} from "./routehelper";

export const Approutes = ({ isAuth }) => {
  return (
    <Fragment>
      <Suspense loader={<ScreenLoader />}>
        <Routes>
          {PUBLIC_ROUTES.map(
            ({ component: Component, children, slug, exact }, index) => (
              <Route
                path={`${slug}`}
                key={index}
                element={<Component />}
              >
                {children.map(
                  (
                    {
                      component: ChildComponent,
                      exact,
                      path,
                      parameter = null,
                    },
                    indexes
                  ) => (
                    <Route
                      key={indexes}
                      path={parameter !== null ? `${path}${parameter}` : path}
                      exact={exact}
                      element={
                        <Publicroutescheck>
                          <ChildComponent />
                        </Publicroutescheck>
                      }
                    />
                  )
                )}
              </Route>
            )
          )}

          {PROTECTED_ROUTES.map(
            ({ slug, exact, component: Component, children }, index) => (
              <Route
                path={slug}
                exact={exact}
                key={index}
                element={<Component />}
              >
                {children.map(({ path, component: ChildComponent }, indexs) => (
                  <Route
                    path={path}
                    element={
                      <Protectedroutescheck isLoggedIn={isAuth}>
                        <ChildComponent />
                      </Protectedroutescheck>
                    }
                    key={indexs}
                  />
                ))}
              </Route>
            )
          )}

          {AUTH_ROUTES.map(
            ({ component: Component, exact, slug, children }, index) => (
              <Route
                path={slug}
                exact={exact}
                element={
                  <Authroutescheck isLoggedIn={isAuth}>
                    <Component />
                  </Authroutescheck>
                }
                key={index}
              >
                {children.map(
                  ({ component: ChildComponent, path, exact ,parameter=null}, index) => (
                    <Route
                      key={index}
                      path={parameter !== null ? `${path}${parameter}` : path}
                      exact={exact}
                      element={<ChildComponent />}
                    />
                  )
                )}
              </Route>
            )
          )}
        </Routes>
      </Suspense>
    </Fragment>
  );
};
