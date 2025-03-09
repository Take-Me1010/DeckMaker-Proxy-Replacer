import { useState } from "react";

import { IconContext } from "react-icons";
import { useChromeStorageLocal } from "use-chrome-storage";

import { AppendMappingModalContent } from "../../options/components/AppendMappingModalContent";
import { MappingSettingColumn } from "../../options/components/MappingSettingColumn";
import { useModal } from "../../options/hooks/useModal";
import { VStack } from "../../shared/components/stacks";
import { type Mapping } from "../../shared/types";
import { extractBasename, toFullUrl } from "../../shared/utils";

const App = () => {
  const [settings, setSettings, isPersistent, error, isInitialStateResolved] =
    useChromeStorageLocal("settings", { mappings: [] as Mapping[] });

  const mappings = settings.mappings;
  const setMappings = (mappings: Mapping[]) => {
    setSettings({ mappings });
  };

  const [editingMapping, setEditingMapping] = useState<Omit<Mapping, "id">>({
    original: "",
    replaced: "",
  });

  const { Modal: AppendMappingModal, openModal: openAppendMappingModal } = useModal(
    <AppendMappingModalContent
      mapping={editingMapping}
      onMappingChange={(m) => {
        setEditingMapping(m);
      }}
    />,
    {
      onConfirm: () => {
        const newMapping = {
          id: mappings.length + 1,
          original: extractBasename(editingMapping.original) as string,
          replaced: editingMapping.replaced,
        } as Mapping;
        setMappings([...mappings, newMapping]);
        setEditingMapping({ original: "", replaced: "" });
      },
      yesText: "登録",
      noText: "キャンセル",
      overlayStyle: {
        width: "calc(100% - var(--deck-editor-width))",
        left: "var(--deck-editor-width)",
      },
    }
  );

  return (
    <>
      <IconContext.Provider value={{ size: "1.5rem" }}>
        <VStack>
          <h1>プロキシ設定画面</h1>
          {error && <div>エラー: {error}</div>}
          <button onClick={() => openAppendMappingModal()}>追加登録</button>
        </VStack>
        <div
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "black",
            margin: "10px 0",
          }}
        ></div>
        {!isPersistent || !isInitialStateResolved ? (
          <div>設定を保存中...</div>
        ) : (
          <VStack gap={2}>
            {mappings.map((mapping) => {
              return (
                <MappingSettingColumn
                  key={mapping.id}
                  mapping={{
                    id: mapping.id,
                    original: toFullUrl(mapping.original),
                    replaced: mapping.replaced,
                  }}
                  onUpdate={(m) => {
                    const newMappings = mappings.map((e) => {
                      if (e.id === m.id) {
                        return {
                          ...e,
                          original: extractBasename(m.original) as string,
                          replaced: m.replaced,
                        };
                      }
                      return e;
                    });
                    setMappings(newMappings);
                  }}
                  onRemove={(m) => {
                    const newMappings = mappings.filter((e) => e.id !== m.id);
                    setMappings(newMappings);
                  }}
                />
              );
            })}
          </VStack>
        )}
        <AppendMappingModal />
      </IconContext.Provider>
    </>
  );
};

export default App;
