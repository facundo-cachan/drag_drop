import { Link } from "@/components";

import type { PageHeaderProps } from "@/components/types";

const PageHeader = ({ title = "Dashboard", link }: PageHeaderProps) => (
  <div className="flex justify-between flex-wrap items-center gap-4 mb-6 lg:mb-8">
    <h2 className="h2">{title}</h2>
    {link && <Link {...link} />}
  </div>
);

export default PageHeader;
