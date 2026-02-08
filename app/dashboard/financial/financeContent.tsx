import { Button, Chip, Skeleton } from "@heroui/react";
import {
  SaxCardReceiveOutline,
  SaxCardSendOutline,
  SaxCardsOutline,
} from "@meysam213/iconsax-react";
import { ArrowDownIcon, ArrowUpIcon, BanknoteArrowDown } from "lucide-react";
import { useState } from "react";
import { ChartAreaGradientFinance } from "~/components/AreaChart";
import { ChartBarFinance } from "~/components/BarChart";
import { FinanceDatatable } from "~/components/FinanceDatatable";
import { ChartPieLabelListFinance } from "~/components/PieChart";

function FinanceContent() {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <div>
      {isLoading ? (
        <div className="flex flex-1 flex-col gap-4">
          <div className="grid auto-rows-min gap-4 sm:grid-cols-3">
            <Skeleton className=" bg-default-100  aspect-video rounded-xl" />
            <Skeleton className=" bg-default-100 aspect-video rounded-xl" />
            <Skeleton className=" bg-default-100 aspect-video rounded-xl" />
          </div>
          <div className="bg-muted/50 min-h-screen flex-1 rounded-xl md:min-h-min" />
        </div>
      ) : (
        <div>
          <div className="grid auto-rows-min gap-4 sm:grid-cols-3">
            <div className="bg-primary-50/50  rounded-xl w-full flex flex-col justify-between aspect-video p-4">
              <>
                <Button
                  isIconOnly
                  color="primary"
                  variant="flat"
                  startContent={<SaxCardsOutline className="size-5" />}
                ></Button>
              </>
              <div className="grid gap-2">
                <span className="text-muted-foreground text-sm">
                  Chiffre d'affaire
                </span>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">250 000 FCFA</span>
                  <Chip
                    color="danger"
                    variant="flat"
                    startContent={
                      <ArrowDownIcon className="size-3"></ArrowDownIcon>
                    }
                    className="flex"
                  >
                    {"2.14%"}
                  </Chip>
                </div>
              </div>
            </div>
            <div className="border-default-200 border rounded-xl w-full flex flex-col justify-between aspect-video p-4">
              <>
                <Button
                  isIconOnly
                  color="success"
                  variant="flat"
                  startContent={<SaxCardReceiveOutline className="size-5" />}
                ></Button>
              </>
              <div className="grid gap-2">
                <span className="text-muted-foreground text-sm">
                  Recette total
                </span>
                <div className="flex justify-between">
                  <span className="text-2xl font-bold">25 000 FCFA</span>

                  <Chip
                    color="success"
                    variant="flat"
                    startContent={
                      <ArrowUpIcon className="size-3"></ArrowUpIcon>
                    }
                    className="flex"
                  >
                    {"5.56%"}
                  </Chip>
                </div>
              </div>
            </div>
            <div className="border-default-200 border rounded-xl w-full flex flex-col justify-between aspect-video p-4">
              <>
                <Button
                  isIconOnly
                  // color="warning"
                  variant="flat"
                  startContent={<SaxCardSendOutline className="size-5" />}
                ></Button>
              </>
              <div className="grid gap-2">
                <span className="text-muted-foreground text-sm">
                  Total des depenses
                </span>
                <div className="flex justify-between">
                  <span className="text-2xl font-bold">50 000 FCFA</span>

                  <Chip
                    color="danger"
                    variant="flat"
                    startContent={
                      <ArrowDownIcon className="size-3"></ArrowDownIcon>
                    }
                    className="flex"
                  >
                    {"8.21%"}
                  </Chip>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[3vh] "></div>
          <div>
            <h4 className="text-2xl font-extrabold">Statistiques</h4>
            <div className="my-5 grid gap-4 sm:grid-cols-2">
              <ChartBarFinance />
              <ChartPieLabelListFinance />
            </div>
            <ChartAreaGradientFinance />
          </div>
          <div className="h-[3vh] "></div>
          <h4 className="text-2xl mb-3 font-extrabold">Dernieres Transactions</h4>
          <FinanceDatatable></FinanceDatatable>
        </div>
      )}
    </div>
  );
}

export default FinanceContent;
