import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { FilterProps } from '../../types/todoType';
export const TodoFilter = ({ setFilter }: FilterProps) => {
  return (
    <div className="flex my-2">
      <Tabs defaultValue="undefined">
        <TabsList className="p-6 shadow-md">
          <TabsTrigger
            className="text-2xl font-bold p-4 aria-selected:underline"
            value="undefined"
            onClick={() => setFilter('undefined')}
          >
            全件
          </TabsTrigger>
          <TabsTrigger
            className="text-2xl font-bold p-4 aria-selected:underline"
            value="true"
            onClick={() => setFilter('true')}
          >
            完了
          </TabsTrigger>
          <TabsTrigger
            className="text-2xl font-bold p-4 aria-selected:underline"
            value="false"
            onClick={() => setFilter('false')}
          >
            未完了
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
};
