# Agentic SE: insight quan trọng

## Mục tiêu

AgentOps phải trở thành một workflow AI-driven SE dùng chung cho nhiều repository nghiệp vụ, thay vì một bộ tool riêng lẻ cho từng repository.

## Mức agentic cần đạt

- Agent làm việc theo vòng lặp: phân tích, thực thi, kiểm tra, sửa lỗi và lặp lại khi cần.
- Human được đưa vào tại các checkpoint quan trọng để phê duyệt, từ chối hoặc điều chỉnh hướng làm.
- Quyết định nghiệp vụ và quy định an toàn không được trao quyền cho agent nếu chưa có sự đồng ý của human.

Mục tiêu này là một tuyên bố định hướng, không đồng nghĩa repository đã triển khai workflow này.

## Nội dung không bằng insight

Ghi thêm tài liệu không tự động tạo ra giá trị. Mỗi nội dung cần trả lời một câu hỏi mà agent sẽ gặp trong thực tế:

| Dữ liệu | Insight cần kiểm tra |
|---|---|
| Văn bản hướng dẫn | Có thay đổi kết quả làm việc của agent và giảm instruction conflict không? |
| Mô tả quy trình | Có còn mơ hồ, có thể lặp lại và có checkpoint rõ ràng không? |
| Hiểu biết ngắn hạn và dài hạn | Có bị lạc hậu hoặc xung đột sau các lần cập nhật không? |
| Nội dung có thể thêm vào context | Có vừa đủ để làm việc mà không bộc lộ context không cần thiết không? |

## Nguyên tắc tài liệu

1. Viết theo nhu cầu thực tế, không viết đủ mọi thông tin có thể có.
2. Giữ instruction ngắn gọn, phân cấp rõ ràng và chỉ giữ lại nội dung ảnh hưởng đến hành vi.
3. Xác định nguồn sở hữu và ngày kiểm tra để tránh thông tin lỗi thời.
4. Đánh giá chi phí inference và context bloat khi tăng số lượng context file.
5. Kiểm thử AGENTS.md bằng các task đại diện: so sánh completion rate, rework, instruction conflict và chi phí inference.

Một nghiên cứu năm 2026 về AGENTS.md cho thấy context file được tối ưu kém có thể làm giảm tỷ lệ hoàn thành task và tăng chi phí inference. Điều này không dẫn đến việc loại bỏ Markdown; nó dẫn đến việc viết tài liệu dựa trên nhu cầu thực tế và kiểm chứng hiệu quả bằng dữ liệu.
