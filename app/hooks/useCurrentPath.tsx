import { useLocation } from 'react-router-dom';

const useCurrentPath = (withParams = false) => {
  const { pathname, search } = useLocation();

  return withParams ? `${pathname}${search}` : pathname;
};

export default useCurrentPath;