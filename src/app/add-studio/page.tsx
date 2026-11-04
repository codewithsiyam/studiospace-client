"use client";

import { PrivatePage } from "@/components/common/PrivatePage";
import { PageHeader } from "@/components/common/SectionHeading";
import { StudioForm } from "@/components/studios/StudioForm";

export default function AddStudioPage() {
  return (
    <PrivatePage>
      {(user) => (
        <div className="container-page section-y">
          <PageHeader title="List your studio" description="Add the details guests need to decide. You can edit or deactivate the listing at any time." />
          <StudioForm mode="create" owner={{ name: user.name, email: user.email }} />
        </div>
      )}
    </PrivatePage>
  );
}
