// import local files
import MonitorPageInterval from '../pages/interval';
import MonitorPageNotification from '../pages/notification';
import useFetch from '../../../../hooks/useFetch';
import Loading from '../../../ui/loading';
import { Alert, Button, Input } from '@lunalytics/ui';
import { MdSearch } from 'react-icons/md';
import { useState } from 'react';
import { createGetRequest } from '../../../../services/axios';
import { toast } from 'react-toastify';

interface ModalProps {
  errors: Record<string, string>;
  inputs: Record<string, any>;
  handleInput: (field: string, value: any) => void;
  pageId: string;
}

const MonitorConfigureDockerModal = ({
  errors,
  inputs,
  handleInput,
  pageId,
}: ModalProps) => {
  const [containers, setContainers] = useState<Array<any>>([]);

  const { isError, isLoading } = useFetch({
    url: '/api/docker/containers',
    onSuccess: (data) => setContainers(data),
  });

  const onSearch = async () => {
    try {
      const response = await createGetRequest('/api/docker/containers', {
        socketPath: inputs.socketPath,
      });
      setContainers(response.data);
    } catch {
      setContainers([]);
      toast.error(
        'Error fetching Docker containers. Please check the socket path and try again.'
      );
    }
  };

  return (
    <>
      {pageId === 'basic' ? (
        <div>
          <div className="monitor-configure-docker-search">
            <Input
              id="input-socket-path"
              title={'Socket Path'}
              value={inputs.socketPath}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                handleInput('socketPath', event.target.value);
              }}
              error={errors.socketPath}
              color="var(--lunaui-accent-900)"
              placeholder="/var/run/docker.sock"
              subtitle="The socket path to the Docker daemon. For example: /var/run/docker.sock"
            />
            <div className="monitor-configure-docker-search-button">
              <Button onClick={onSearch}>
                <MdSearch size={20} />
                <div>Search</div>
              </Button>
            </div>
          </div>

          {isLoading ? (
            <Loading className="loading max-width monitor-configure-docker-loading" />
          ) : null}
          {isError || !containers?.length ? (
            <div className="monitor-configure-docker-error">
              <Alert
                status="error"
                description="Unable to find any Docker containers. Please make sure the Docker daemon is running and you have the necessary permissions to access it."
                title="Missing Containers"
                variant="border"
              />
            </div>
          ) : null}
          {containers?.length ? (
            <div>
              <div className="monitor-configure-docker-header">
                <div>Container Name</div>
                <div>Image</div>
                <div className="monitor-configure-docker-header-actions">
                  Actions
                </div>
              </div>

              {containers.map(
                (container: {
                  id: string;
                  name: string;
                  platform: string;
                  image: string;
                }) => (
                  <div
                    key={container.id}
                    className="monitor-configure-docker-item"
                  >
                    <div>
                      <div>{container.name}</div>
                      <div className="monitor-configure-docker-item-platform">
                        {container.platform}
                      </div>
                    </div>
                    <div className="monitor-configure-docker-item-image">
                      {container.image}
                    </div>
                    <div className="monitor-configure-docker-item-actions">
                      {inputs.url === container.name ? (
                        <div className="monitor-configure-docker-item-selected">
                          Selected
                        </div>
                      ) : (
                        <Button
                          variant="border"
                          color="green"
                          onClick={() => {
                            handleInput('url', container.name);
                          }}
                        >
                          Select
                        </Button>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          ) : null}
        </div>
      ) : null}

      {pageId === 'interval' ? (
        <MonitorPageInterval
          inputs={inputs}
          errors={errors}
          handleInput={handleInput}
        />
      ) : null}

      {pageId === 'notification' ? (
        <MonitorPageNotification
          inputs={inputs}
          errors={errors}
          handleInput={handleInput}
        />
      ) : null}

      {pageId === 'advanced' ? (
        <div className="monitor-configure-advanced-empty">
          Nothing to see here, maybe there will be more stuff here in the future
        </div>
      ) : null}
    </>
  );
};

MonitorConfigureDockerModal.displayName = 'MonitorConfigureDockerModal';

export default MonitorConfigureDockerModal;
