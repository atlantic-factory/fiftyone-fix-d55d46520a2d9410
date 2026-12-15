import { mainSample, type mainSampleQuery } from "@fiftyone/relay";
import { useRelayEnvironment } from "react-relay";
import { useRecoilCallback } from "recoil";
import { fetchQuery } from "relay-runtime";
import { modalSampleVariables } from "../recoil";

/**
 * Refetches the open modal sample from the server, so that changes made by
 * the backend (e.g. an operator deleting labels) are rendered in the modal.
 * Does nothing when no sample is open.
 */
const useRefetchModalSample = () => {
  const environment = useRelayEnvironment();

  return useRecoilCallback(
    ({ snapshot }) =>
      async () => {
        const variables = await snapshot.getPromise(modalSampleVariables);
        if (!variables) {
          return;
        }

        await fetchQuery<mainSampleQuery>(
          environment,
          mainSample,
          variables,
        ).toPromise();
      },
    [environment],
  );
};

export default useRefetchModalSample;
