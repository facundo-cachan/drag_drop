'use client';

import { startTransition, useActionState, useEffect, useState } from "react";

import { getAll } from "./actions";
import { getInitials } from "@/utils/string";
import { useLayout } from "@/providers";
import { useDragAndDrop } from "@/hooks";
import { Button, Modal, Link, Text, View } from "@/components";

import type { DragEvent, KeyboardEvent, MouseEvent } from "react";

const dc = [
  {
    id: 1,
    name: "ANSV",
  }
]
const ous = [
  {
    id: 1,
    name: "Direccion de Licencias",
  },
  {
    id: 2,
    name: "Direccion de Recursos Humanos",
  },
  {
    id: 3,
    name: "Direccion de Informatica",
  },
  {
    id: 4,
    name: "Direccion de Contabilidad",
  },
];

const PageOrganizations = () => {
  const { handlers } = useDragAndDrop();
  const { t, showModal, setShowModal } = useLayout();
  const [organization, setOrganization] = useState<{ id: number, name: string }[] | null>(null);
  const [state, formAction, isPending] = useActionState(getAll, undefined);

  useEffect(() => {
    // FIXME: This is a hack to close the modal when the component is mounted
    setShowModal((prev) => ({
      ...prev,
      isOpen: false,
    }));

    // Restore organization from sessionStorage
    const savedMapping = sessionStorage.getItem("organization");
    if (savedMapping) {
      try {
        const mapping = JSON.parse(savedMapping);
        Object.keys(mapping).forEach((destId) => {
          const destNode = document.getElementById(destId);
          const srcIds = mapping[destId];
          srcIds.forEach((srcId: string) => {
            const srcNode = document.getElementById(srcId);
            if (srcNode && destNode) {
              destNode.appendChild(srcNode);
              srcNode.textContent = getInitials(srcNode.textContent || "");
              srcNode.classList.remove("w-auto", "p-2");
              srcNode.classList.add("avatar");
            }
          });
        });
      } catch (e) {
        console.error("Error restoring organization mapping", e);
      }
    }
  }, []);

  useEffect(() => {
    if (!isPending && state?.data) {
      setShowModal((prev) => ({
        ...prev,
        isOpen: true,
      }));
      setOrganization(state.data);
    }
  }, [state, isPending]);

  const handleCloseModal = () => {
    setShowModal({
      isOpen: false,
      title: "Modal",
      description: "Modal description",
      onClose: () => { },
    });
  };
  const handleContextMenu = (e: MouseEvent, name: string) => {
    e.preventDefault();
    e.stopPropagation();
    startTransition(() => {
      formAction(new FormData());
    });
    setShowModal({
      isOpen: false,
      title: name,
      description: "Modal description",
      onClose: handleCloseModal,
    });
  };
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
    }
  };
  const saveOrganization = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    handlers.onDrop(e);

    // Save to sessionStorage after a short delay to allow DOM updates from dropHandler (which is async)
    setTimeout(() => {
      const mapping: Record<string, string[]> = {};
      dc.forEach(({ id }) => {
        const destId = `dest-${id}`;
        const destNode = document.getElementById(destId);
        if (destNode) {
          const children = Array.from(destNode.children).map((child) => child.id);
          if (children.length > 0) {
            mapping[destId] = children;
          }
        }
      });
      sessionStorage.setItem("organization", JSON.stringify(mapping));
    }, 100);
  };

  return (
    <View className="flex flex-col min-h-screen items-center justify-center gap-8 p-8">
      <Text type="h1" className="text-2xl font-bold text-center">
        {t('dragAndDrop')}, {t('toOrganizeEntities')}
      </Text>

      <View className="flex flex-wrap gap-8 justify-center">

        {/* Move Section */}
        <View className="flex flex-col gap-4 p-4 border rounded shadow-sm w-full">
          <Text type="h2" className="font-semibold self-center">{t('organizationUnits')}</Text>
          <View id="organization">

            {ous.map(({ id, name }) => (
              <Button key={id} draggable="true" id={`src-${id}`} disabled={isPending}
                className={`${["bg-red-100", "bg-blue-100", "bg-green-100", "bg-yellow-100", "bg-purple-100", "bg-pink-100"][id % 6]} h-12 w-auto border rounded-lg p-2 text-center text-gray-800`}
                onContextMenu={(e) => handleContextMenu(e, name)}
                {...handlers}
                aria-label="Draggable move source"
                onKeyDown={handleKeyDown}
              >
                {name}
              </Button>))}
            {dc.map(({ id, name }) => (
              <View key={id} className="flex flex-col gap-4 w-full p-8 border-2 border-dashed border-blue-400 bg-blue-50/50 rounded-xl text-center min-w-[200px] min-h-[100px] flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300">
                <Text className="text-blue-600 font-medium">{name}</Text>
                <View
                  id={`dest-${id}`}
                  {...handlers}
                  onDrop={saveOrganization}
                  aria-label={name}
                  onKeyDown={handleKeyDown}
                  className="w-full p-8 border-2 border-dashed border-blue-400 bg-blue-50/50 rounded-xl text-center min-w-[200px] min-h-[100px] flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                </View>
              </View>
            ))}
          </View>

        </View>
      </View>
      <Modal title={showModal.title} description={showModal.description} isOpen={showModal.isOpen} onClose={showModal.onClose}>
        {organization?.map(({ id, name }) => (
          <Link key={id} href={`/backoffice/operadores/${id}`} className="font-semibold underline">{name}</Link>
        ))}
      </Modal>
    </View >
  );
};

export default PageOrganizations;
