import { useChromeStorageLocal } from "use-chrome-storage";

import { VStack } from "../shared/components/stacks";
import { Mapping } from "../shared/types";
import { toFullUrl } from "../shared/utils";

import { MappingColumn } from "./MappingColumn";

const App = () => {
  const [settings] = useChromeStorageLocal("settings", { mappings: [] as Mapping[] });

  const mappings = settings?.mappings || [];

  const openOptionsPage = () => {
    chrome.runtime.openOptionsPage();
  };

  return (
    <VStack gap={0.5}>
      <h1>設定中プロキシ一覧</h1>
      <button onClick={openOptionsPage}>設定画面へ</button>
      <VStack gap={1}>
        {mappings.map((mapping) => (
          <MappingColumn
            key={mapping.id}
            mapping={{
              id: mapping.id,
              original: toFullUrl(mapping.original),
              replaced: mapping.replaced,
            }}
          />
        ))}
      </VStack>
    </VStack>
  );
};

export default App;
