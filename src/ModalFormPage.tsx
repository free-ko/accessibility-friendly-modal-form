import { Button, ModalForm } from "@/components";
import { useModal } from "./hooks";

const ModalFormPage = () => {
  const { openModal } = useModal();

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Button
        className="bg-blue-500 text-white p-3 rounded-md cursor-pointer"
        onClick={async () => {
          await openModal({
            title: "신청 폼",
            description: "이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.",
            content: <ModalForm onSubmit={() => {}} />,
            usePromise: true,
          });
        }}
      >
        🚀 신청폼 작성
      </Button>
    </div>
  );
};

export default ModalFormPage;
