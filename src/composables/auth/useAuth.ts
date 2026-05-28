interface useAuthReturn {
  user: any;
  isLoggedIn: boolean;
  isAbsoluteAdmin: boolean;
  role: string;
  accessToken: string;
}

export function useAuth(): useAuthReturn {
  return {
    user: {},
    isLoggedIn: false,
    isAbsoluteAdmin: false,
    role: "USER",
    accessToken: "",
  };
}
