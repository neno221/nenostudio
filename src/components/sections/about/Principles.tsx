import { Heading } from "@/components/ui/Heading";
import { Label } from "@/components/ui/Label";
import { principles } from "@/data/about";
import { cx } from "@/lib/cx";

/** "Core values": numbered principles stacked as sticky rows. */
export function Principles() {
  return (
    <section id="values" className="section_principles">
      <div className="padding-global">
        <div className="container-max">
          <div className="principles_list">
            {principles.map(({ label, title, text, modifier }) => (
              <div key={label} className={cx("principle_item", modifier)}>
                <div className="principle_row">
                  <div className="principle_label">
                    <Label>{label}</Label>
                  </div>
                  <div className="principle_content">
                    <div className="principle_header">
                      <Heading>{title}</Heading>
                    </div>
                    <div className="principle_text-col">
                      <div className="principle_text-col-wrap">
                        <p className="principle_text">{text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
