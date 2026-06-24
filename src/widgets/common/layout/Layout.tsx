import { FC, ReactNode } from 'react';
import Navbar from '@/widgets/common/navbar/Navbar';
import { useQueue } from '@/features/generation-queue';
type LayoutProps = {
  children?: ReactNode;
};
const Layout: FC<LayoutProps> = (props) => {
  const { children } = props;

  const { searchQuery, setSearchQuery } = useQueue();
  return (
    <>
      <Navbar searchQuery={searchQuery} onSearchQuery={setSearchQuery} />
      <main>{children}</main>
    </>
  );
};

export default Layout;
