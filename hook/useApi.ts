"use client";
import { useCallback, useState } from "react";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { toast } from "sonner";
import { ResponseMessages } from "@/utils/response.messages";
import { links } from "@/utils/links";
import { CODE_NOT_FOUND, CODE_SUCCESS, CODE_UNAUTHORIZED } from "@/utils/response.codes";

type ApiResponse = {
  responseCode: number;
  message: string;
  data: any;
};

const useApiRequest = <T extends (...args: any[]) => any>(apiFunc: T) => {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const request = useCallback(
    async (
      router: AppRouterInstance,
      ...args: Parameters<typeof apiFunc>
    ): Promise<void> => {
      setLoading(true);
      try {
        const result: ApiResponse = await apiFunc(...args);
        setData(result);
        setLoading(false);

        if (result.responseCode !== CODE_SUCCESS) {
          toast.error(result?.message || ResponseMessages.SOMETHING_WENT_WRONG);
        }
        if (result.responseCode === CODE_UNAUTHORIZED) {
          localStorage.clear();
          router.push(links.HOME);
        }
      } catch (error: any) {
        setData(error?.response?.data);
        setLoading(false);
        if (error?.response?.data?.responseCode === CODE_NOT_FOUND) return;
        toast.error(
          error?.response?.data?.message ||
          ResponseMessages.INTERNAL_SERVER_ERROR
        );
        if (error?.response?.data?.responseCode === CODE_UNAUTHORIZED) {
          localStorage.clear();
          router.push(links.HOME);
        }
      }
    },
    [apiFunc]
  );

  return { data, loading, request };
};

export default useApiRequest;
